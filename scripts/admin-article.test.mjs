import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('../src/pages/admin/index.astro', import.meta.url), 'utf8');
const form = source.match(/<form id="postForm"[\s\S]*?<\/form>/)[0];
const script = source.match(/<script is:inline>([\s\S]*?)<\/script>/)[1];

function editor(t) {
  const { window } = new JSDOM(form + '<div id="adminToast"></div>', { runScripts: 'outside-only' });
  t.after(() => window.close());
  const field = id => window.document.getElementById(id);
  const timers = [];
  window.setTimeout = (_, delay) => timers.push(delay);
  window.eval(script);
  window.getRichEditorContent = () => '<p>Draft body</p>';
  field('postTitle').value = 'Test story';
  field('postExcerpt').value = 'Test summary';
  const save = () => window.handleSavePost({ preventDefault() {} });
  const upload = () => window.handleCoverUpload({ target: { files: [new window.File(['test'], 'cover.jpg')] } });
  return { window, field, save, upload, timers };
}

test('an unconfirmed save keeps the form editable and never schedules reload', async t => {
  const { window, field, save, timers } = editor(t);
  for (const [response, expected] of [
    [new Response('<html>Login</html>'), /HTTP 200/],
    [Response.json({ error: 'SUPABASE_SERVICE_ROLE_KEY is required' }, { status: 500 }), /SERVICE_ROLE_KEY/],
    [new Response('', { status: 401 }), /Session expired/],
    [Response.json({ success: true, post: { id: 1, is_published: false } }), /article list/],
  ]) {
    window.fetch = async () => response;
    await save();
    assert.equal(field('postSaveError').hidden, false);
    assert.match(field('postSaveError').textContent, expected);
    assert.equal(field('btnSavePost').disabled, false);
    assert.equal(field('postTitle').value, 'Test story');
    assert.deepEqual(timers, []);
  }
});

test('a failed cover prevents accidental publication but permits an explicit draft', async t => {
  const { window, field, save, upload, timers } = editor(t);
  const original = field('postCoverUrl').value;
  window.fetch = async () => new Response('', { status: 413 });
  await upload();
  assert.match(field('coverUploadText').textContent, /too large/);
  await save();
  assert.match(field('postSaveError').textContent, /Retry the cover/);
  field('postIsPublished').value = 'false';
  window.updatePostButton();
  assert.match(field('btnSavePost').textContent, /Save Draft/);
  window.fetch = async (_, options) => {
    const post = JSON.parse(options.body);
    assert.equal(post.is_published, false);
    assert.equal(post.cover_image_url, original);
    assert.equal(post.content_html, '<p>Draft body</p>');
    return Response.json({ success: true, post: { ...post, id: 1 } });
  };
  await save();
  assert.match(field('adminToast').textContent, /saved as draft/);
  assert.ok(timers.includes(1200));
});

test('publish waits for the cover and submits its confirmed URL', async t => {
  const { window, field, save, upload } = editor(t);
  const pending = Promise.withResolvers();
  window.fetch = () => pending.promise;
  const uploading = upload();
  await save();
  assert.match(field('postSaveError').textContent, /Wait for the cover/);
  pending.resolve(Response.json({ success: true, url: '/image.jpg' }));
  await uploading;
  window.fetch = async (_, options) => {
    const post = JSON.parse(options.body);
    assert.equal(post.cover_image_url, '/image.jpg');
    assert.equal(post.is_published, true);
    return Response.json({ success: true, post: { ...post, id: 2 } });
  };
  await save();
  assert.match(field('adminToast').textContent, /published live/);
  assert.equal(field('postSaveError').hidden, true);
});
