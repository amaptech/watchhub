'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "d9b63fb907ad1317020636316d0a4576",
"assets/AssetManifest.bin.json": "3a8de40c6d596c6944bce0010d8cb331",
"assets/AssetManifest.json": "e6a3ac8bbe9eb4b32bd42bf697b82dce",
"assets/assets/fonts/OLD.ttf": "9db54cfec3db3a0a2317e416e7ae6532",
"assets/assets/media/avator/avator.jpg": "109df47056e20538ab805d228b16aa86",
"assets/assets/media/back_video/angel.mp4": "6d2cf7e2d438ae85cadb8be76f35bdfb",
"assets/assets/media/back_video/couple_1.mp4": "26a9a7c5522547e1e5f837a4b527506d",
"assets/assets/media/back_video/pheonix3.mp4": "57e37c19cc9938b1deea95e7bcfaa8c2",
"assets/assets/media/back_video/watch1.mp4": "22f35cc99f5b6f086a2df54678d38863",
"assets/assets/media/back_video/watch2.mp4": "b14e0df980ceeef365790cee54a2bcf9",
"assets/assets/media/back_video/watch3.mp4": "33ccd131ca0ee33ce7ed1b3d8b6e4f7e",
"assets/assets/media/banner/download%2520(1).jpeg": "ce2c920f3511b2c08ebb9e335d6a5adb",
"assets/assets/media/banner/download%2520(2).jpeg": "12b8774df23c7031c7d6c4d08059438b",
"assets/assets/media/banner/download%2520(3).jpeg": "12c0829ba4322e35c2b945639ce0fdc3",
"assets/assets/media/banner/download%2520(4).jpeg": "f975dd9bce98f19df1d28aaaa0c2d8f5",
"assets/assets/media/banner/download%2520(5).jpeg": "0b223a63b4996d2a56f7a5ed10d78e5c",
"assets/assets/media/banner/download%2520(6).jpeg": "e91acaf32ea0ba7b815971be3ef309fe",
"assets/assets/media/banner/download.jpeg": "e939e440177ba07ab0a2c106dadd9343",
"assets/assets/media/banner/drawer.jpg": "7af027b154da54ce37a2c434b8906464",
"assets/assets/media/banner/images%2520(1).jpeg": "15ca8ed23c122dabad2f59d7ef304cb2",
"assets/assets/media/banner/images%2520(2).jpeg": "9850c90fb28ae231b76ce56097f0ef9c",
"assets/assets/media/banner/images%2520(3).jpeg": "f2bf52f6f4d3f753707b981938e8e06f",
"assets/assets/media/banner/images%2520(4).jpeg": "80da9502c48cada0766dbe0533acf923",
"assets/assets/media/banner/images%2520(5).jpeg": "76521e37296a1681117f394d0c5858d0",
"assets/assets/media/banner/images%2520(6).jpeg": "2b6f332a2718c5b4358e8b21e568db5c",
"assets/assets/media/banner/images.jpeg": "26354e58ff1639c4565b8d579f335d5f",
"assets/FontManifest.json": "09e5b7f1df0bab455f64cc8b6d2ed67f",
"assets/fonts/MaterialIcons-Regular.otf": "e143198df0ddeb9d3ed032b5355fd595",
"assets/NOTICES": "d4191dc48bc7b641603d2e21fbae5030",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "c46a275daaaf0180f41fbed3caa5ade5",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "313fa06fcdf249da54e7b0338316631d",
"/": "313fa06fcdf249da54e7b0338316631d",
"main.dart.js": "dafc948497b1cbe52850e582e409e874",
"manifest.json": "6a5f9c791bd108984b570b0ed4c95519",
"version.json": "4b61072df84fe0d487cd27ef2e67a43c"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
