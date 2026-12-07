'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "c37c6fcc9ecd8d79eabe0e489b8c0da1",
"assets/AssetManifest.bin.json": "4b0149c587853f3bdd26512ddb38134f",
"assets/AssetManifest.json": "36325390aa17f84ab32c80f80423dea8",
"assets/assets/fonts/Boogaloo-Regular.ttf": "674e6a030ef6967f601a4c50fbe07868",
"assets/assets/fonts/Dangrek-Regular.ttf": "c1524d3470970db52cd77d99e0a6d4b7",
"assets/assets/fonts/Questrial-Regular.ttf": "74a3a9121f919fdb9e61ee96b545ed1e",
"assets/assets/icons/ai.png": "a216fa649e72c1b95814ef94f0a43839",
"assets/assets/icons/ar.png": "e465183abdffee18501e732df90c636c",
"assets/assets/icons/architecture_patterns.png": "e2fc3a195868e4a24b93c36f537880bc",
"assets/assets/icons/bd.png": "2c7e2f72e37d354aca2c09d1309b392c",
"assets/assets/icons/blockchain.png": "bd7ed82418dc15d63c975fdb331189e1",
"assets/assets/icons/code.png": "e7936e3004b373b5a997e6ba9ec26867",
"assets/assets/icons/design.png": "5576cf597635514e88d503d64766a252",
"assets/assets/icons/firebase.png": "25580cb32b759dfda5077829e32397a1",
"assets/assets/icons/flutter.png": "c64f7410951d9256ce7ee1331ec431ec",
"assets/assets/icons/gestion.png": "8e628891e09c11f624ced15cb12213ee",
"assets/assets/icons/github.png": "b928218902729f511f865ced4c561556",
"assets/assets/icons/herramienta.png": "05f5b31752ea1fc1803ff914cd053dc2",
"assets/assets/icons/linkedin.png": "2171a1933329fd80bdb2e1bb88035875",
"assets/assets/icons/robot.png": "bc503d762e13636de97f032942709d9d",
"assets/assets/icons/seo.png": "0dfb2659c02ffbeda750991d39ea0b85",
"assets/assets/icons/solidity.png": "6622ac79a9b56393a61754542e9c8831",
"assets/assets/icons/traducir.png": "69b5a35c60375277a6349ab4c4c1da84",
"assets/assets/icons/unity.png": "e60d6b5b2ba45edf60418e3540386c3b",
"assets/assets/icons/ux_ui.png": "f4a26e2e714d7ef2bb9f6b1a4c231c50",
"assets/assets/icons/version_control_2.png": "4b5d2ae0f3dfee7b660985ddb63f5cad",
"assets/assets/photos/flutter/aiju_platform/chat_bot_detail.png": "bcbf6e04c51df2697274c1b16211c324",
"assets/assets/photos/flutter/aiju_platform/demo_info.png": "b81d0a863f4381b1269f756eb0e76559",
"assets/assets/photos/flutter/aiju_platform/feeling_recognition.png": "5361f2766246b59c74d7fa02a4e9aacb",
"assets/assets/photos/flutter/aiju_platform/google_ai_recognition_2021.png": "60ebd77385dfe6c3b9d06999706fe7fb",
"assets/assets/photos/flutter/aiju_platform/image_recognition.png": "d4e6cc0814dc9b746d1654ffb9398a50",
"assets/assets/photos/flutter/aiju_platform/init.png": "849f4f7b2da23f574b7d22a0b036dae4",
"assets/assets/photos/flutter/aiju_platform/init_2.png": "a9d2128fb166361f7ba19f46f8332935",
"assets/assets/photos/flutter/aiju_platform/login.png": "218b9ae6ae02a75b0d925ffe286bc24a",
"assets/assets/photos/flutter/aiju_platform/proyect_structure.png": "7d77eda3790f84870426552a3c3b6e85",
"assets/assets/photos/flutter/inmertech/0_login.jpg": "97c3e0cde408ec8dfa837040f0c5ffae",
"assets/assets/photos/flutter/inmertech/10_ia_admin.jpg": "a108d9b631f40dbfceaa689a9dbfdedb",
"assets/assets/photos/flutter/inmertech/11_ceo_ciudad.jpg": "4a7e2ca06f6b17205a96824df12dadd5",
"assets/assets/photos/flutter/inmertech/12_ceo_panel.jpg": "f69645a5c6a7ea1167c711e9b8933e88",
"assets/assets/photos/flutter/inmertech/1_portal_page.jpg": "e234f8cb118a3e5e930df7588c79db44",
"assets/assets/photos/flutter/inmertech/2_game_detail.jpg": "03b45513e965a5a3112ae63b4e8ddb3c",
"assets/assets/photos/flutter/inmertech/3_reporting_pdf.jpg": "0699f9533f3a9a34b2cc0dabb5ad2c34",
"assets/assets/photos/flutter/inmertech/4_sim_preview.jpg": "e684388ae599d5dab86ad55d5137ef16",
"assets/assets/photos/flutter/inmertech/5_visual_novel_preview.jpg": "b8ea49308419600653732e7478240b6a",
"assets/assets/photos/flutter/inmertech/6_decision_view.jpg": "1139a032fe19d363910c141b39e88a83",
"assets/assets/photos/flutter/inmertech/7_example_event.jpg": "93610b41f1b6d36afc691f58e79f0b64",
"assets/assets/photos/flutter/inmertech/8_results_view.jpg": "9c272a1dfd50d7f2ef219d3c93564084",
"assets/assets/photos/flutter/inmertech/9_ia_chat.jpg": "31e339a0550487c2e06c77d47723b584",
"assets/assets/photos/flutter/liflow/0_tasks.jpg": "3c421522195fd57253d7790e4c6173b8",
"assets/assets/photos/flutter/liflow/1_pomodoro.jpg": "a6170b0f3b92d26723507e917ca1ba7a",
"assets/assets/photos/flutter/liflow/2_voice.jpg": "4d723041647c57dd4cd105f9df34b6c2",
"assets/assets/photos/flutter/liflow/3_new_task.jpg": "fa02656a085f1dd5a976f9606365f7c7",
"assets/assets/photos/flutter/liflow/4_other_avatar.jpg": "41ce6dc79318adbd698efe9d67b538a1",
"assets/assets/photos/flutter/liflow/5_settings.jpg": "571bf01950a51be7f048a2e8b3797f21",
"assets/assets/photos/flutter/listnology/categories.png": "6dadf7436ea61bbcc4be8724b651c39c",
"assets/assets/photos/flutter/listnology/create_share.png": "78840e4939f9769071c4673c803098e8",
"assets/assets/photos/flutter/listnology/shopping_list.png": "e10d953f4da7abb924b3f893b5c3a4bf",
"assets/assets/photos/flutter/petit/chat_global.png": "4ff6b8b1d72da53446ddbd9b38172b14",
"assets/assets/photos/flutter/petit/chat_group.png": "0cc9652eb271aeb437852457e47580b9",
"assets/assets/photos/flutter/petit/chat_person.png": "2baa5ba04f64bfdbe1ad86cb3c02717c",
"assets/assets/photos/flutter/petit/edit_profile.png": "3d504433c987ea115616ce286d740dec",
"assets/assets/photos/flutter/petit/event.png": "6d6cd9841fc1ef82e2e0da08c3a922f7",
"assets/assets/photos/flutter/petit/login.png": "b8109352df67f992a6a5de790c56b160",
"assets/assets/photos/flutter/petit/pincode.png": "7b18c2151e60d4942eeabbf67625db97",
"assets/assets/photos/flutter/petit/profile.png": "0dc0b5a0804dc718a2abd8ac5fe3871a",
"assets/assets/photos/flutter/petit/ranking.png": "a3b4686ed0f380e52b8d59e2a4a1b360",
"assets/assets/photos/flutter/petit/settings.png": "dc6142aa4f32ff632b03522c09d0eab9",
"assets/assets/photos/flutter/petit/sign_up.png": "31debf8635ed68560841f9d88c380611",
"assets/assets/photos/flutter/petit/voting.png": "f9795bee0ba49ca506863ffaa71220ed",
"assets/assets/photos/flutter/web_curriculum/preview_1.png": "e8af00d51de31b86ef62f042543dadee",
"assets/assets/photos/flutter/web_curriculum/preview_2.png": "18eff946a33051e7790fb4f664d2042f",
"assets/assets/photos/flutter/web_curriculum/preview_3.png": "e6c83aafae6a4514bd7515891407d1b2",
"assets/assets/photos/keyboard.jpg": "a2c11a15ab1ae5720d20e21c7d2e56a1",
"assets/assets/photos/me_2.jpeg": "585b54f42d30f8223539923a482a7042",
"assets/assets/photos/solidity/fuguland/contract.png": "9050ae179035977336aed3e7a40f219d",
"assets/assets/photos/solidity/fuguland/fugus.png": "4f70197d3fdcd6b077ff47991171037a",
"assets/assets/photos/solidity/fuguland/whitepaper_pvp.png": "1dd69c81a2823224dc7ed75f5bf072bb",
"assets/assets/photos/unity/app_emotions/preview_1.png": "4c930b262614e39562d5fb43785b74a7",
"assets/assets/photos/unity/app_emotions/preview_2.png": "7a51ed04de0ef2615ba37744a5c666cc",
"assets/assets/photos/unity/app_emotions/preview_3.png": "383c762e73b403dde0ec62d028220dc7",
"assets/assets/photos/unity/clips_ar/preview_1.png": "b5bb7ba90597d57e98dd640f7d0a6f0c",
"assets/assets/photos/unity/clips_ar/preview_2.png": "57656824130bb6ca47152e43195dcded",
"assets/assets/photos/unity/clips_ar/preview_3.png": "87cea9d6682b04b40b22fcbecb7685ea",
"assets/assets/photos/unity/dulk/preview_1.png": "e4c9d87a219dacf39b435483bbe40941",
"assets/assets/photos/unity/dulk/preview_2.png": "b3e1166f43ec1d5c78c4a1530d33e575",
"assets/assets/photos/unity/dulk/preview_3.png": "2c885699b8c5d3f965e3f7053286ded6",
"assets/assets/photos/unity/intelect/preview_1.png": "0b5d576e4da61e1c360844c9618fb2e2",
"assets/assets/photos/unity/intelect/preview_2.png": "901e48b9a15e727020d94c4b85ead14d",
"assets/assets/photos/unity/intelect/preview_3.png": "83cc288aed39e82c70d00107fd2c9a7f",
"assets/assets/photos/unity/samt_sudoe/preview_1.png": "48b523d2c8253b70ac055be3d9fc7459",
"assets/assets/photos/unity/samt_sudoe/preview_2.png": "f66ec1e1db4a00cd13b86f658ae02e21",
"assets/assets/photos/unity/samt_sudoe/preview_3.png": "3a5232ee46a76915fb2d0a0ea328495c",
"assets/assets/photos/unity/tranquill_app/preview_1.png": "747e2360a24b81b65f5774474f32562f",
"assets/assets/photos/unity/tranquill_app/preview_2.png": "a3c9aa67cfc4843af6e46c1707f82086",
"assets/assets/photos/unity/tranquill_app/preview_3.png": "6689e9588d79fb170b7cb3546739cf94",
"assets/assets/photos/unity/trycicle/datos.jpeg": "0d3338fec5df451c82f952df83f06c45",
"assets/assets/photos/unity/trycicle/triciclo.png": "6cbea57e37627ef8a6ad7958a7aa227f",
"assets/assets/photos/unity/trycicle/triciclo_nieve.png": "0bb14f5066790efca784e133a1065205",
"assets/assets/photos/unity/unity_games_aiju/baby_susu.png": "ca7c829147e37a6d96f3ffe34be4c442",
"assets/assets/photos/unity/unity_games_aiju/bike.png": "75d5219291d323efaeaf9f0c3f1c0076",
"assets/assets/photos/unity/unity_games_aiju/emotions.png": "33e416dd537786f80ebf4cd3b1234c4b",
"assets/assets/photos/unity/unity_games_aiju/paola_reina.png": "e9e78514e8dd7a90cf161db59f6ede31",
"assets/assets/photos/unity/unity_games_aiju/puzzles_2D.png": "d796bb449c99ea8d1e314a8198e3f45c",
"assets/assets/photos/unity/unity_games_aiju/puzzles_3D.png": "a7de2292aa9a93268f82af5bc584ff6a",
"assets/assets/photos/unity/unity_games_aiju/puzzles_3D_2.png": "63adf9b49ee4a32cc6b85bf23732391d",
"assets/assets/photos/unity/unity_games_aiju/tambor.png": "8aa468c9bddb71144c01fb09d8d709d2",
"assets/assets/photos/unity/unity_games_aiju/tambor_v2.png": "b48fe985d886240314e0f4c9cdb169df",
"assets/FontManifest.json": "674f97dfc402464f26e0eed097b65cec",
"assets/fonts/MaterialIcons-Regular.otf": "f523ac4ca8afcf6983da188b5902d295",
"assets/NOTICES": "44134bd4240ec97583fec08a16775025",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "825e75415ebd366b740bb49659d7a5c6",
"assets/packages/font_awesome_flutter/lib/fonts/fa-brands-400.ttf": "143efd2a99d783dec929f385f863ddc0",
"assets/packages/font_awesome_flutter/lib/fonts/fa-regular-400.ttf": "262525e2081311609d1fdab966c82bfc",
"assets/packages/font_awesome_flutter/lib/fonts/fa-solid-900.ttf": "269f971cec0d5dc864fe9ae080b19e23",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "27361387bc24144b46a745f1afe92b50",
"canvaskit/canvaskit.wasm": "a37f2b0af4995714de856e21e882325c",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "f7c5e5502d577306fb6d530b1864ff86",
"canvaskit/chromium/canvaskit.wasm": "c054c2c892172308ca5a0bd1d7a7754b",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "9fe690d47b904d72c7d020bd303adf16",
"canvaskit/skwasm.wasm": "1c93738510f202d9ff44d36a4760126b",
"cv.html": "fe5adba53403f7b31dd09650bed91a07",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "929d5b97081e8f2087f3d7728d0bdf69",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "ce43d82042f9405700db841bb2ea3441",
"/": "ce43d82042f9405700db841bb2ea3441",
"main.dart.js": "f1a74727310bbd3133ff049fe64f57fa",
"manifest.json": "c1746fe190a5cd8e6c4c48de3007b1d9",
"og-image.jpg": "64f6b6c220e3ff428f27d89e9eb904f2",
"version.json": "9640df76fad238e2ee9ec97b2687fe91",
"_frame.html": "f414209db8aedbfef25e893e1876b040"};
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
