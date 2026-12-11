// check.js: tests your Cafe Menu API the same way your instructor will.
// 1. Start your API in one terminal:     npm start
// 2. Run this in a SECOND terminal:      npm run check
// It adds one test item, edits it and deletes it again, so data.json ends up as it started.
const BASE = 'http://localhost:3000';

async function call(method, path, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }
  const res = await fetch(BASE + path, options);
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* not JSON */ }
  return { status: res.status, json };
}

const results = [];
function check(part, label, ok, got) {
  results.push({ part, ok });
  console.log(`${ok ? '  PASS' : '  FAIL'}  ${label}${ok ? '' : `   (got: ${got})`}`);
}

async function main() {
  try {
    await fetch(BASE + '/');
  } catch {
    console.log('Cannot reach ' + BASE + '. Is your API running (npm start) in another terminal?');
    process.exit(1);
  }
  console.log("Checking Alex's Cafe Menu API at " + BASE + '\n');

  console.log('Part A: reading the menu');
  let r = await call('GET', '/');
  check('A', 'GET /  -> 200 and a JSON message', r.status === 200 && !!r.json?.message, r.status);
  r = await call('GET', '/menu');
  const all = Array.isArray(r.json) ? r.json : [];
  check('A', 'GET /menu  -> 200 and an array of items', r.status === 200 && all.length >= 5,
        `${r.status}, ${Array.isArray(r.json) ? all.length + ' items' : 'not an array'}`);
  const first = all[0] || { id: 101 };
  r = await call('GET', `/menu/${first.id}`);
  check('A', `GET /menu/${first.id}  -> 200 and that item`, r.status === 200 && r.json?.id == first.id,
        r.status);
  r = await call('GET', '/menu/9999999');
  check('A', 'GET /menu/9999999  -> 404', r.status === 404, r.status);

  console.log('\nPart B: query string, the special, unknown routes');
  r = await call('GET', '/menu?category=tea');
  const tea = Array.isArray(r.json) ? r.json : [];
  check('B', 'GET /menu?category=tea  -> only tea items', r.status === 200 && tea.length > 0 &&
        tea.every(i => i.category === 'tea') && tea.length < all.length,
        `${r.status}, ${tea.length} items`);
  r = await call('GET', '/menu/special');
  check('B', 'GET /menu/special  -> 200 and one item', r.status === 200 && !!r.json?.name &&
        !Array.isArray(r.json), `${r.status} ${JSON.stringify(r.json)?.slice(0, 60)}`);
  r = await call('GET', '/no-such-page');
  check('B', 'GET /no-such-page  -> 404 with error.message', r.status === 404 &&
        !!r.json?.error?.message, `${r.status} ${JSON.stringify(r.json)?.slice(0, 60)}`);

  console.log('\nPart C: adding an item (POST)');
  r = await call('POST', '/menu', { name: 'Check Scone', category: 'bakery', price: 2.5 });
  const made = r.json || {};
  check('C', 'POST /menu (valid)  -> 201 and the new item with an id', r.status === 201 && !!made.id,
        `${r.status} ${JSON.stringify(r.json)?.slice(0, 60)}`);
  r = await call('POST', '/menu', { name: 'No Price', category: 'tea' });
  check('C', 'POST /menu (no price)  -> 400', r.status === 400, r.status);

  console.log('\nPart D: editing and deleting (PUT, DELETE)');
  const id = made.id || 9999998;
  r = await call('PUT', `/menu/${id}`, { name: 'Check Scone', category: 'bakery', price: 3 });
  const after = await call('GET', `/menu/${id}`);
  check('D', 'PUT /menu/:id  -> 204 and the price really changed', r.status === 204 &&
        after.json?.price === 3, `${r.status}, price now ${after.json?.price}`);
  r = await call('PUT', '/menu/9999999', { name: 'X', category: 'tea', price: 1 });
  check('D', 'PUT /menu/9999999  -> 404', r.status === 404, r.status);
  r = await call('DELETE', `/menu/${id}`);
  const gone = await call('GET', `/menu/${id}`);
  check('D', 'DELETE /menu/:id  -> 204 and the item is gone', r.status === 204 && gone.status === 404,
        `${r.status}, then GET gave ${gone.status}`);
  r = await call('DELETE', '/menu/9999999');
  check('D', 'DELETE /menu/9999999  -> 404', r.status === 404, r.status);

  console.log('\n---------------------------------------------');
  let mark = 0;
  for (const part of ['A', 'B', 'C', 'D']) {
    const mine = results.filter(x => x.part === part);
    const ok = mine.filter(x => x.ok).length;
    const full = ok === mine.length;
    if (full) mark += 0.25;
    console.log(`Part ${part}: ${ok}/${mine.length} checks${full ? '   0.25' : '   0'}`);
  }
  console.log(`Estimated mark: ${mark.toFixed(2)} / 1`);
}

main();
