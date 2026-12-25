/* TCGP Deck Lab — Service Worker (오프라인 지원)
 *
 * - install: 앱 껍데기(HTML·데이터·매니페스트·아이콘)를 프리캐시
 * - fetch  : 페이지 이동은 네트워크 우선(실패 시 캐시한 index.html),
 *            그 밖의 같은 출처 정적 파일은 캐시 우선 + 백그라운드 갱신
 * - activate: 이전 버전 캐시 삭제
 *
 * 파일 내용을 바꿔 배포하면 아래 CACHE_NAME 의 버전을 올려 주세요.
 */
const CACHE_NAME = "tcgp-deck-lab-v3";
const PRECACHE = [
  "./",
  "./index.html",
  "./cards_data.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512-maskable.png",
  "./apple-touch-icon.png",
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(PRECACHE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(
          keys.filter(function (k) { return k !== CACHE_NAME; })
              .map(function (k) { return caches.delete(k); })
        );
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/sw.js")) return; // SW 스크립트 자체는 캐시하지 않는다

  // 페이지 이동: 네트워크 우선 → 오프라인이면 캐시한 index.html
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(function (res) {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put("./index.html", copy);
            });
          }
          return res;
        })
        .catch(function () {
          return caches.match(req, { ignoreSearch: true }).then(function (hit) {
            return hit || caches.match("./index.html");
          });
        })
    );
    return;
  }

  // 정적 파일: 캐시 우선, 온라인이면 뒤에서 최신본으로 갱신
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      const fromNet = fetch(req).then(function (res) {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      });
      if (cached) {
        fromNet.catch(function () { /* 오프라인 갱신 실패는 무시 */ });
        return cached;
      }
      return fromNet.catch(function () { return Response.error(); });
    })
  );
});
