// Checks what your app DOES, the same way the marker will.
// 1. Start your app first:   npm run dev
// 2. In a second terminal:   npm run check
// It adds one special called "Check Latte" and then deletes it again.

const BASE = process.argv[2] || 'http://localhost:3000';
let total = 0;

async function call(method, path, body) {
  try {
    const res = await fetch(BASE + path, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
    let data = null;
    try {
      data = await res.json();
    } catch {
      // not JSON (a page) - that is fine for pages
    }
    return { status: res.status, data };
  } catch {
    return { status: 0, data: null };
  }
}

const why = (r) => (r.status === 0 ? 'skipped: Part B (POST) must work first' : `got ${r.status}`);

function part(letter, title, checks) {
  const passed = checks.every((c) => c.ok);
  console.log(`\nPart ${letter}  ${title}  ${passed ? '0.25 / 0.25' : '0 / 0.25'}`);
  for (const c of checks) {
    console.log(`  ${c.ok ? 'PASS' : 'FAIL'}  ${c.name}${c.ok ? '' : '   <- ' + c.hint}`);
  }
  if (passed) total += 0.25;
}

const home = await call('GET', '/');
if (home.status === 0) {
  console.log(`Cannot reach ${BASE}. Start the app with "npm run dev" first, then run "npm run check" in a second terminal.`);
  process.exit(1);
}

// ---- A: read
const list = await call('GET', '/api/specials');
const isList = Array.isArray(list.data);
part('A', 'GET /api/specials', [
  { name: 'GET /api/specials answers 200', ok: list.status === 200, hint: `got ${list.status} (Task 3)` },
  { name: 'it sends an array', ok: isList, hint: 'return Response.json(specials) (Task 3)' },
  {
    name: 'every special has _id, name and price',
    ok: isList && list.data.length > 0 && list.data.every((s) => s._id && s.name && typeof s.price === 'number'),
    hint: 'is the database seeded? (npm run seed)',
  },
]);

// ---- B: create
const created = await call('POST', '/api/specials', {
  name: 'Check Latte',
  price: 4.5,
  description: 'Made by npm run check',
});
const id = created.data && created.data._id;
const bad = await call('POST', '/api/specials', { price: 2 });
const after = await call('GET', '/api/specials');
part('B', 'POST /api/specials', [
  { name: 'POST answers 201 with the saved special', ok: created.status === 201 && !!id, hint: `got ${created.status} (Task 5)` },
  { name: 'the new special is in the list', ok: Array.isArray(after.data) && after.data.some((s) => s._id === id), hint: 'save it with Special.create(...)' },
  { name: 'a special without a name answers 400', ok: bad.status === 400, hint: `got ${bad.status}: use try / catch` },
]);

// ---- D (before C, while the special still exists): dynamic routes and pages
const one = id ? await call('GET', `/api/specials/${id}`) : { status: 0 };
const detailsPage = id ? await call('GET', `/specials/${id}`) : { status: 0 };
const about = await call('GET', '/about');
const add = await call('GET', '/add');

// ---- C: delete
const del = id ? await call('DELETE', `/api/specials/${id}`) : { status: 0 };
const gone = id ? await call('GET', `/api/specials/${id}`) : { status: 0 };
part('C', 'DELETE /api/specials/[id]', [
  { name: 'DELETE answers 200', ok: del.status === 200, hint: `${why(del)} (Task 6)` },
  { name: 'after the delete, GET /api/specials/[id] answers 404', ok: gone.status === 404, hint: why(gone) },
]);

part('D', 'pages and dynamic routes', [
  { name: 'GET /api/specials/[id] answers 200 with that special', ok: one.status === 200 && one.data && one.data.name === 'Check Latte', hint: `${why(one)} (Task 7)` },
  { name: 'the page /specials/[id] exists', ok: detailsPage.status === 200, hint: `${why(detailsPage)} (Task 7)` },
  { name: 'the page /about exists', ok: about.status === 200, hint: `got ${about.status} (Task 2)` },
  { name: 'the page /add exists', ok: add.status === 200, hint: `got ${add.status} (Task 2)` },
]);

console.log(`\nTotal from the checks: ${total} / 1`);
console.log('The marker also opens your pages and looks at your screenshots.');
