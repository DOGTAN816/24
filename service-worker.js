const CACHE_NAME = "manager-auth-github-pages-v2";

// GitHub Pages 프로젝트 주소(/24/)에서도 동작하도록
// 서비스 워커의 기준 주소를 사용합니다.
const APP_BASE = self.registration.scope;

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./login.html",
  "./main.html",
  "./css/common.css",
  "./css/login.css",
  "./css/main.css",
  "./js/auth.js",
  "./js/login.js",
  "./js/main.js",
  "./manifest.json",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/logo.png",
  "./assets/profile.png"
].map(path => new URL(path, APP_BASE).toString());

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request);
    })
  );
});
