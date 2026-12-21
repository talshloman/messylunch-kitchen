// Keeps the game on the device, so it opens without a connection.
// tools/build-web.mjs fills in the list: every file with its SHA-256.
// A version is stored complete or not at all, so old and new files never mix.
const FILES = {
 "version": "5d04b343e416",
 "list": {
  "index.html": "sha256-TP3zYHgVO5nVIKn8u4CuGd42tw/q2a9COax/IiTmvG0=",
  "privacy.html": "sha256-eOziNl6QDUU1pjBuzxlufOQZdjhlUxUOBJwePLycmOo=",
  "reading.css": "sha256-opWemLPzd70dpevzzxtDAngZY37QxHsdMqxeqcVfPj0=",
  "site.webmanifest": "sha256-UP7UIKl8PETS+oM5LQqiLHYJ/lNsMCIfSoYjDjhdvHg=",
  "icon-192.png": "sha256-QP/uRvhYFkalfBqZXakq9GD7f5Q4FQQKpv5yuzaSCRM=",
  "icon-512.png": "sha256-9EwTe/3CXa3xrg+quDDwHMLULOhSQMjcMwVtBS7yFiI=",
  "icon-maskable.png": "sha256-1uKXXvT8Bw9a41BbH0VU6E9dvlIWsztVL1L0EyA1vis=",
  "apple-touch-icon.png": "sha256-IZPPlOG6B722fiKwF86n8W8TeMfv68Es5XevRlP/IJk=",
  "v-7d9b42d6d4/again-cheese.mp3": "sha256-LFL/S/1DsXeK7HtEyudJULnLq4G4i0I+NCsldXxcUc8=",
  "v-7d9b42d6d4/again-cucumber.mp3": "sha256-PCz/D/YAbAKWjx1siAhrw4cNATLW4BQwZrg3Gz5PR9o=",
  "v-7d9b42d6d4/again-egg.mp3": "sha256-YgzVI1+jq9rl3F+Ude5Kg9NGB33wKKanoZL1X3iZR7k=",
  "v-7d9b42d6d4/again-tomato.mp3": "sha256-IEzJinm1eyzfHWvpjLEuoZONuI7FSwSGZyTn3uu1ots=",
  "v-7d9b42d6d4/bye.mp3": "sha256-XtupE1hi4j1ypViwnUogntTQY7IjpAZNthakHXpT1e4=",
  "v-7d9b42d6d4/closed.mp3": "sha256-lw8W8bljI/ZqTSDDJa195fVAtHQSgqWnI/EyzUau4Jc=",
  "v-7d9b42d6d4/closed-full.mp3": "sha256-+/6op1RTHpjshjrbrSF7pljoS2OZ/wyTDn5SjQei6yk=",
  "v-7d9b42d6d4/end.mp3": "sha256-Qy3lfdbXqvE+OTSkzhvPcusG0mMkbWxDP7GAjAHwHVY=",
  "v-7d9b42d6d4/everyone.mp3": "sha256-ok0a3Sj8MViLTAu7BN0P1DpQ6E1j8TMfn5+fIBcoVnU=",
  "v-7d9b42d6d4/goal.mp3": "sha256-fy0x5ENrgYlv602C0efB6iFwPPDWdVGIJWsd7gL9Wrg=",
  "v-7d9b42d6d4/how.mp3": "sha256-v1tPf9iHLtwQJfL77gQu8g4om+mvX9H1PWsruq2MzRQ=",
  "v-7d9b42d6d4/how-calm.mp3": "sha256-vR66Nh8WnExnqArbeo/G7V/O2I8FdwKSTyj0jkmMSd0=",
  "v-7d9b42d6d4/keep.mp3": "sha256-ueinL1o+MSAwyltukLRnXxxYCIjDh2DUoAi45vwP1Mc=",
  "v-7d9b42d6d4/mind.mp3": "sha256-grMyQ56HOObTZnFlGHZyw+1vKILguP59ouFNSQvS5uk=",
  "v-7d9b42d6d4/olives.mp3": "sha256-5olFH1sapWOXoPOKlzFs957Og8C4RnpSGoRyfFvMfzk=",
  "v-7d9b42d6d4/open.mp3": "sha256-Yx21Y/BduKKiU5iOSmBLyw5LQKIc9V0KQOLQpUbJQeQ=",
  "v-7d9b42d6d4/p-back.mp3": "sha256-yuSBBjV5FAcJy73MlqYtgxYzjJnj0ynKfQR49o0iSRY=",
  "v-7d9b42d6d4/p-bag.mp3": "sha256-MgLN76227RTKOcoU63QjzL+eTrKqZZUn2cvKq/YdwaI=",
  "v-7d9b42d6d4/p-eyes.mp3": "sha256-KkyIPyGpRnJeenelf2TY55KSQkcy8HmLXEAtSnrOWrg=",
  "v-7d9b42d6d4/p-fly.mp3": "sha256-fGFv1q620p96UQllpHQHe9z7gu/xt9s2f5/AVV1c0FI=",
  "v-7d9b42d6d4/p-hands.mp3": "sha256-HSR8Hot0+pdx+SJ1+mkYrVmtBduzUVGY5jU7SGg26G8=",
  "v-7d9b42d6d4/p-line.mp3": "sha256-QSL3gs7GFdzdQ3lfcztrPrsZKwcIIoBc3dhBOrFyhMM=",
  "v-7d9b42d6d4/p-table.mp3": "sha256-puvhfDKpBrm0Uzhql1Qn7/lWHo0tytujuGtA1g+AVr0=",
  "v-7d9b42d6d4/p-whisper.mp3": "sha256-S/DyPJgZod4LHq5fm+j7sVe1b3KMPkVvPPeyfydYLt4=",
  "v-7d9b42d6d4/plan-today.mp3": "sha256-WQDylcl18dS9eQiBEl8AsyqJbytd7jItuN7V+mausPE=",
  "v-7d9b42d6d4/prep.mp3": "sha256-wWfqd4mzD/r8FQnLoMyJaKMjEEacZMUvKEcRvrZqcc0=",
  "v-7d9b42d6d4/reflect.mp3": "sha256-dn1Unie/ktiIFA9vxUkWjoS+8GLtPnjsgbpUw0GUjWY=",
  "v-7d9b42d6d4/say-it.mp3": "sha256-Ibraf7HPj/DJpy9dyF/Y6X6jv5U3/Z7rN9wSvfm3MW4=",
  "v-7d9b42d6d4/served-0.mp3": "sha256-ymcZxvoENOe1JA63q48HuoNTrtPE9uty+ZZ07Dwqa48=",
  "v-7d9b42d6d4/served-1.mp3": "sha256-tN3OXcWgoNfUSKo88tQ8n4inSfkn4xQED/BvWKsW/sc=",
  "v-7d9b42d6d4/served-10.mp3": "sha256-7r2Hh0ZCJVQbLA3DVGWL4j1jAv0yfnaNSjFQja2FysM=",
  "v-7d9b42d6d4/served-11.mp3": "sha256-6sS8MW2MrwobMBCJJRWNkOv4lk7VDi06WZicvGwbpXE=",
  "v-7d9b42d6d4/served-12.mp3": "sha256-CrWLhDePmywCYJ0ttJ/D05v/DAYCx0nPCM8twMtCxEc=",
  "v-7d9b42d6d4/served-13.mp3": "sha256-ZGPZnQtjSYzZh1SSoQjLbPsnbiZFJvVUqYZK8db00dI=",
  "v-7d9b42d6d4/served-14.mp3": "sha256-noUKdbStF3R9zgkVNhsdLOx+2JsMAEKB7Utz71LlsJ8=",
  "v-7d9b42d6d4/served-2.mp3": "sha256-hRkPuHZpArjvWZBMp+Zvji/WOX7Y/ZlPwyE3AX6YAt0=",
  "v-7d9b42d6d4/served-3.mp3": "sha256-16jdpfHpqlCCwPOPEFzWNHh41wwqDnSGd0MoPZIxvX0=",
  "v-7d9b42d6d4/served-4.mp3": "sha256-1LsdmH+XG03v4QetEu98Xt3WN2vQ3Wzp+mkr8C3FFFs=",
  "v-7d9b42d6d4/served-5.mp3": "sha256-SggFAVD386bjkWjYNUnIu+KUvMryPPM49QPgknkD6e0=",
  "v-7d9b42d6d4/served-6.mp3": "sha256-MffnY3vcf2QQpR0VzsF82JrEs+atFVjKXKRj1q3Mw4w=",
  "v-7d9b42d6d4/served-7.mp3": "sha256-PqcObx1B0dfkQpVbYz3kx2XqiuWvY2pp6hZiv5aIKyI=",
  "v-7d9b42d6d4/served-8.mp3": "sha256-DLl4lFHoYhAGyfwHkGj1hgKRSUEUd3VpwrKzfirjIDw=",
  "v-7d9b42d6d4/served-9.mp3": "sha256-5mXtjHoEpJcDaGGY+gbnmHQWfMw4ARHNnxvHuJFZzKg=",
  "v-7d9b42d6d4/start-cheese.mp3": "sha256-wX995KwYUFho7PW4cOqb6E88nr405cxmAawCbHbKW0c=",
  "v-7d9b42d6d4/start-cucumber.mp3": "sha256-dm0+8hx0IB/It0u1l4VMwPBl+CAzPLx/Hlth3OxqBUk=",
  "v-7d9b42d6d4/start-egg.mp3": "sha256-OAR1/mpdFcLnJnW4iE3xfRvrYeVqKPbp5rhRffXg0Yc=",
  "v-7d9b42d6d4/start-tomato.mp3": "sha256-uY4YJ1k3i3dbh6QRiTfSgY3k08OFGpRH9ULvGNNGCsM=",
  "v-7d9b42d6d4/story.mp3": "sha256-ZAJljQNh5ELgSofIwhTDDiGwachZctNB4QXnk4LVs8Q=",
  "v-7d9b42d6d4/task.mp3": "sha256-WqFUZdnl5oJPnIgwstfzq9bJBOLQH7mpHEAPEk4Yv+s=",
  "v-7d9b42d6d4/task-plan.mp3": "sha256-jLl13a7/HzFzdYfbv8XTAtcO22CdvbxskO266l7utSg=",
  "v-7d9b42d6d4/tell.mp3": "sha256-HcztUyndZOI6Z8xSuoOGsUH3nfIP2DvX+aIuF3puQz4=",
  "v-7d9b42d6d4/waited-0.mp3": "sha256-0LSelcgEOCmQO6NqZ6aGGxhsu9ZfWQO8IcoP1yrbywY=",
  "v-7d9b42d6d4/waited-1.mp3": "sha256-IhnUZI5CFzGVJqukNBzuehZGP8euv5jMaWFrRpBzpWs=",
  "v-7d9b42d6d4/waited-2.mp3": "sha256-32fkumHUowgFujTFU0WOeQieEj6zXnng0D6X55IW2QY=",
  "v-7d9b42d6d4/waited-3.mp3": "sha256-fJiCdnpLnf7YCE/obh+l6vYy5UW1O9UE1AOniyCetTo=",
  "v-7d9b42d6d4/waited-4.mp3": "sha256-3PgODgIa51Ik4lcd0RwgJpnD5w2t4bLI+p/xcmBD1Fo=",
  "v-7d9b42d6d4/waited-5.mp3": "sha256-UvSf+k8/ddnMYkWCuly+V4pTAGROQIH7D58qRCfy7tA=",
  "v-7d9b42d6d4/waited-6.mp3": "sha256-q5d2eQPCs9ph0c6M5+o+nNBBsUXovDPvzDRRDsuHhOE=",
  "v-7d9b42d6d4/wanted-0.mp3": "sha256-/5YtxN7b0LDvbYWAoii+GpH6UUR/zWqVRoa6Panyvsk=",
  "v-7d9b42d6d4/wanted-1.mp3": "sha256-GO81zXersV39j2SiZZMXRx9CXihzNtsTGxI1qSe77oQ=",
  "v-7d9b42d6d4/wanted-2.mp3": "sha256-d5iO47FQ/8+yKTH1MdjpeAXmuo9yLaNdvREmMlu8HPI=",
  "v-7d9b42d6d4/wanted-3.mp3": "sha256-DN+pZhxl+sPDBUiCZphryyY4EQLKcaBpuopu+u7nuE8=",
  "v-7d9b42d6d4/wanted-4.mp3": "sha256-EvPxpnIegetgawEe6b13yxeoOqEkHhFlt1r9yTM4uUI=",
  "v-7d9b42d6d4/wanted-5.mp3": "sha256-n59A9+ZVmxvUB28yGq5DpLUnJus8cMmn/oCHtdvE+3E=",
  "v-7d9b42d6d4/wanted-6.mp3": "sha256-UJ6Dp+ErWevk5G9Yoxk0sNLBm4Mi1sl6TDapsBVW92Q=",
  "v-7d9b42d6d4/what-hard.mp3": "sha256-BIcrjfN8p9xmYcAzHVffHUxtKn1Ygvd//3T4jVcyXsk=",
  "v-7d9b42d6d4/what-helped.mp3": "sha256-0MXOHnhXf/d3j+Pzg8BwQAkk/qvTC8wCLiKhjtRl4m0="
 }
};
const NAME = 'messy-kitchen-';
const CACHE = `${NAME}${FILES.version}`;

// Takes over at once. An open page is not disturbed: it has already loaded all
// its files. Waiting for a message from the page instead is not reliable: Chrome
// sometimes never lets the waiting version in.
self.addEventListener('install', (event) => event.waitUntil(store().then(() => self.skipWaiting())));
async function store() {
  const cache = await caches.open(CACHE);
  try {
    await Promise.all(
      // A file that does not match its fingerprint fails here, and the old version stays.
      Object.entries(FILES.list).map(async ([path, integrity]) => cache.put(path, await fetch(new Request(path, { cache: 'reload', integrity })))),
    );
  } catch (e) {
    await caches.delete(CACHE);
    throw e;
  }
}

self.addEventListener('activate', (event) =>
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(NAME) && k !== CACHE).map((k) => caches.delete(k))))),
);

// Asked by the page, which reloads itself when its own version is older.
self.addEventListener('message', (event) => event.data === 'version' && event.ports[0]?.postMessage(FILES.version));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const home = new URL('./', self.location.href);
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== home.origin || !url.pathname.startsWith(home.pathname)) return;
  const path = url.pathname.slice(home.pathname.length).replace(/(^|\/)$/, '$1index.html');
  if (!Object.prototype.hasOwnProperty.call(FILES.list, path)) return;
  event.respondWith(caches.open(CACHE).then((c) => c.match(path)).then((hit) => (hit ? part(hit, request.headers.get('range')) : fetch(request))));
});

// Safari plays sound only when it gets the exact piece of the file that it asked for (status 206).
async function part(hit, range) {
  const m = /^bytes=(\d+)-(\d*)$/.exec(range || '');
  if (!m) return hit;
  const all = await hit.arrayBuffer();
  const from = Number(m[1]);
  const to = Math.min(m[2] ? Number(m[2]) : Infinity, all.byteLength - 1);
  if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${all.byteLength}` } });
  return new Response(all.slice(from, to + 1), { status: 206, headers: { 'Content-Type': hit.headers.get('content-type') || 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${from}-${to}/${all.byteLength}` } });
}
