/* सर्विस वर्कर: डेटा हमेशा नेटवर्क से आता है, इसलिए पुराना डेटा नहीं दिखेगा। */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).catch(function () {
    if (e.request.mode === "navigate") {
      return new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;background:#0b1220;color:#fff;padding:24px"><h2>इंटरनेट नहीं है</h2><p>नेट चालू करके दोबारा खोलें।</p>', { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }
    return Response.error();
  }));
});
