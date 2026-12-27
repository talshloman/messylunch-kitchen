// Keeps the game on the device, so it opens without a connection.
// tools/build-web.mjs fills in the list: every file with its SHA-256.
// A version is stored complete or not at all, so old and new files never mix.
const FILES = {
 "version": "f988f5458aaa",
 "list": {
  "index.html": "sha256-Lk7alqGdfXHwNyz+/wicFwHRjC5dhimXNrB+9QRSbK4=",
  "privacy.html": "sha256-jL5s+gpqSHonWoAKej0WR/oGBDFOYnQuzO8sRza2bhg=",
  "reading.css": "sha256-opWemLPzd70dpevzzxtDAngZY37QxHsdMqxeqcVfPj0=",
  "site.webmanifest": "sha256-nS+I4btN1P2cRKbSRCsdlvyy1pQObksQwORXtHDXzZo=",
  "icon-192.png": "sha256-QP/uRvhYFkalfBqZXakq9GD7f5Q4FQQKpv5yuzaSCRM=",
  "icon-512.png": "sha256-9EwTe/3CXa3xrg+quDDwHMLULOhSQMjcMwVtBS7yFiI=",
  "icon-maskable.png": "sha256-1uKXXvT8Bw9a41BbH0VU6E9dvlIWsztVL1L0EyA1vis=",
  "apple-touch-icon.png": "sha256-IZPPlOG6B722fiKwF86n8W8TeMfv68Es5XevRlP/IJk=",
  "v-3800237a63/again-cheese.mp3": "sha256-lwwPqJE86L8SAYhDSW+qSCe7E27JUhnrWXfaG2C7iMo=",
  "v-3800237a63/again-cucumber.mp3": "sha256-WZ3aJ3UyYsz0Lj6tj04UGm01SJA5nGKfLD2TZs+LkHc=",
  "v-3800237a63/again-egg.mp3": "sha256-N9Zt8cTnxlyyiNHtPQw12zn5yDefFG3Pn9IrPDUX9n8=",
  "v-3800237a63/again-tomato.mp3": "sha256-svbjgF4jNfPFmZHu4Xoq04kFl+4eTkiaaEsnfBKpymk=",
  "v-3800237a63/bye.mp3": "sha256-xYhG9Bhn9Ml2KQPJ9Gjk7dI1XYMd5LVmZKK4QIkuiYA=",
  "v-3800237a63/closed.mp3": "sha256-0lMiN2ZpqSLb3AJBAN/v4AB1fKSvPURymq6NocOPc+k=",
  "v-3800237a63/closed-full.mp3": "sha256-+/6op1RTHpjshjrbrSF7pljoS2OZ/wyTDn5SjQei6yk=",
  "v-3800237a63/end.mp3": "sha256-Qy3lfdbXqvE+OTSkzhvPcusG0mMkbWxDP7GAjAHwHVY=",
  "v-3800237a63/everyone.mp3": "sha256-CqJ/X08X+Lnmur1i9ia3ogaVpZK3LdBjpnUfY5SoGvM=",
  "v-3800237a63/goal.mp3": "sha256-JuilTiXL+ub+Jun3cvdv9b6vpLldkPKvwURzPbhtohU=",
  "v-3800237a63/how.mp3": "sha256-fYB9jS/LDfEmbLUEB+OE/pmwJ/U3MVh9nlmFqcxptQk=",
  "v-3800237a63/how-calm.mp3": "sha256-oFFNRm8M+yNtfCY5v+Ov1uJ+bC8mnrh1HW/er4sYNZU=",
  "v-3800237a63/keep.mp3": "sha256-ueinL1o+MSAwyltukLRnXxxYCIjDh2DUoAi45vwP1Mc=",
  "v-3800237a63/mind.mp3": "sha256-0QtpSOsf+Eg/BHa3t+M8V6AyM7siXIln8J3RqCdTzcA=",
  "v-3800237a63/olives.mp3": "sha256-k8iCCkaHbNIdpGiUsJgiu61tS9qTbOqyuJCLbOovpsg=",
  "v-3800237a63/open.mp3": "sha256-paVL4igm6AKbM83NQuSZQ2UDhbfwypg6K1zurw5cZoo=",
  "v-3800237a63/p-back.mp3": "sha256-ykxUMt7AScQ2CSwjw2pYU89OO0c0kdulAU+91MqJfTs=",
  "v-3800237a63/p-bag.mp3": "sha256-v+a9fjSAGCtYTt46iP8+EWygjkGxuJRajy/Wk1ddFsI=",
  "v-3800237a63/p-eyes.mp3": "sha256-5gtrnmr1+YF6vMgzfGeiKGjRLU6ai6bljrgJu6C8Rpg=",
  "v-3800237a63/p-fly.mp3": "sha256-fGFv1q620p96UQllpHQHe9z7gu/xt9s2f5/AVV1c0FI=",
  "v-3800237a63/p-hands.mp3": "sha256-HSR8Hot0+pdx+SJ1+mkYrVmtBduzUVGY5jU7SGg26G8=",
  "v-3800237a63/p-line.mp3": "sha256-JAWyUdInfzLg9Oadw3wKjIEWYhsLp9Q/p9Dccq7KllY=",
  "v-3800237a63/p-table.mp3": "sha256-K53yQWEHo4c0+Y6T1AMl1Wq8Jg5mOjA6QhqwpU1n/1I=",
  "v-3800237a63/p-whisper.mp3": "sha256-MgV24MKU6JosSzSlECfaQi82FXAaZH+xUnu5tcit0J0=",
  "v-3800237a63/plan-today.mp3": "sha256-Lhx9qXxPou46I7mi6R8xJE8Ccn7NeQlaZRTWvhPjUDs=",
  "v-3800237a63/prep.mp3": "sha256-a58Wd22ay6mZ8ImkqYfSF/CPoMJNClFkdA/cD5OEN6E=",
  "v-3800237a63/reflect.mp3": "sha256-jLspGN9fH3fHsqDRvs8Ohzo6nTbUVzVsa41K5FTM6vo=",
  "v-3800237a63/say-it.mp3": "sha256-jiBeSjSVRk3F212nXPZbsoiOO0OjhUeZmOT2O4vXP4s=",
  "v-3800237a63/served-0.mp3": "sha256-ymcZxvoENOe1JA63q48HuoNTrtPE9uty+ZZ07Dwqa48=",
  "v-3800237a63/served-1.mp3": "sha256-tN3OXcWgoNfUSKo88tQ8n4inSfkn4xQED/BvWKsW/sc=",
  "v-3800237a63/served-10.mp3": "sha256-7r2Hh0ZCJVQbLA3DVGWL4j1jAv0yfnaNSjFQja2FysM=",
  "v-3800237a63/served-11.mp3": "sha256-6sS8MW2MrwobMBCJJRWNkOv4lk7VDi06WZicvGwbpXE=",
  "v-3800237a63/served-12.mp3": "sha256-CrWLhDePmywCYJ0ttJ/D05v/DAYCx0nPCM8twMtCxEc=",
  "v-3800237a63/served-13.mp3": "sha256-ZGPZnQtjSYzZh1SSoQjLbPsnbiZFJvVUqYZK8db00dI=",
  "v-3800237a63/served-14.mp3": "sha256-noUKdbStF3R9zgkVNhsdLOx+2JsMAEKB7Utz71LlsJ8=",
  "v-3800237a63/served-2.mp3": "sha256-hRkPuHZpArjvWZBMp+Zvji/WOX7Y/ZlPwyE3AX6YAt0=",
  "v-3800237a63/served-3.mp3": "sha256-16jdpfHpqlCCwPOPEFzWNHh41wwqDnSGd0MoPZIxvX0=",
  "v-3800237a63/served-4.mp3": "sha256-1LsdmH+XG03v4QetEu98Xt3WN2vQ3Wzp+mkr8C3FFFs=",
  "v-3800237a63/served-5.mp3": "sha256-SggFAVD386bjkWjYNUnIu+KUvMryPPM49QPgknkD6e0=",
  "v-3800237a63/served-6.mp3": "sha256-MffnY3vcf2QQpR0VzsF82JrEs+atFVjKXKRj1q3Mw4w=",
  "v-3800237a63/served-7.mp3": "sha256-PqcObx1B0dfkQpVbYz3kx2XqiuWvY2pp6hZiv5aIKyI=",
  "v-3800237a63/served-8.mp3": "sha256-DLl4lFHoYhAGyfwHkGj1hgKRSUEUd3VpwrKzfirjIDw=",
  "v-3800237a63/served-9.mp3": "sha256-5mXtjHoEpJcDaGGY+gbnmHQWfMw4ARHNnxvHuJFZzKg=",
  "v-3800237a63/start-cheese.mp3": "sha256-MGAWwgomcyL1YMjKue+F+0Aw3Axv0Y1PMzNCLKGG+Nk=",
  "v-3800237a63/start-cucumber.mp3": "sha256-YH2Ls4K4pRq33srTadf5Ynd4DExFeu2L87LF6N4tPkM=",
  "v-3800237a63/start-egg.mp3": "sha256-hhRa6LBkvULfAvq4E3FroypBZyhurrKBi+0qpcdb7M0=",
  "v-3800237a63/start-tomato.mp3": "sha256-xjay6fU0H2rfpvIQ72c8FF2ALn6wsUWg84vEy8E2K7U=",
  "v-3800237a63/story.mp3": "sha256-kwSmdHegx5Ho2B8UwXLEcih7AIJUP/f/lCPdlY6CYnU=",
  "v-3800237a63/task.mp3": "sha256-N8E1cOlPUo1FDANphMQY4lM/f/xNNprA8qSuvwmQFMY=",
  "v-3800237a63/task-plan.mp3": "sha256-nmksa5nzY9SI9YLOdaacym+nDp6CGlwlndqe6YC8bn0=",
  "v-3800237a63/tell.mp3": "sha256-HcztUyndZOI6Z8xSuoOGsUH3nfIP2DvX+aIuF3puQz4=",
  "v-3800237a63/waited-0.mp3": "sha256-0LSelcgEOCmQO6NqZ6aGGxhsu9ZfWQO8IcoP1yrbywY=",
  "v-3800237a63/waited-1.mp3": "sha256-IhnUZI5CFzGVJqukNBzuehZGP8euv5jMaWFrRpBzpWs=",
  "v-3800237a63/waited-2.mp3": "sha256-32fkumHUowgFujTFU0WOeQieEj6zXnng0D6X55IW2QY=",
  "v-3800237a63/waited-3.mp3": "sha256-fJiCdnpLnf7YCE/obh+l6vYy5UW1O9UE1AOniyCetTo=",
  "v-3800237a63/waited-4.mp3": "sha256-3PgODgIa51Ik4lcd0RwgJpnD5w2t4bLI+p/xcmBD1Fo=",
  "v-3800237a63/waited-5.mp3": "sha256-UvSf+k8/ddnMYkWCuly+V4pTAGROQIH7D58qRCfy7tA=",
  "v-3800237a63/waited-6.mp3": "sha256-q5d2eQPCs9ph0c6M5+o+nNBBsUXovDPvzDRRDsuHhOE=",
  "v-3800237a63/wanted-0.mp3": "sha256-/5YtxN7b0LDvbYWAoii+GpH6UUR/zWqVRoa6Panyvsk=",
  "v-3800237a63/wanted-1.mp3": "sha256-GO81zXersV39j2SiZZMXRx9CXihzNtsTGxI1qSe77oQ=",
  "v-3800237a63/wanted-2.mp3": "sha256-d5iO47FQ/8+yKTH1MdjpeAXmuo9yLaNdvREmMlu8HPI=",
  "v-3800237a63/wanted-3.mp3": "sha256-DN+pZhxl+sPDBUiCZphryyY4EQLKcaBpuopu+u7nuE8=",
  "v-3800237a63/wanted-4.mp3": "sha256-EvPxpnIegetgawEe6b13yxeoOqEkHhFlt1r9yTM4uUI=",
  "v-3800237a63/wanted-5.mp3": "sha256-n59A9+ZVmxvUB28yGq5DpLUnJus8cMmn/oCHtdvE+3E=",
  "v-3800237a63/wanted-6.mp3": "sha256-UJ6Dp+ErWevk5G9Yoxk0sNLBm4Mi1sl6TDapsBVW92Q=",
  "v-3800237a63/what-hard.mp3": "sha256-qqshbmtOlv640T4LixqqY+l7p6qy32XSI43uYMu9YVA=",
  "v-3800237a63/what-helped.mp3": "sha256-ms9CC9aFyoCVGDwPz/Tm81NxbrmhZFlLXfpkKSKHjNw="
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
