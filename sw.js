// ALYZ PLAY Service Worker — intercepts download requests
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));

self.addEventListener('message', async e => {
  if (e.data && e.data.type === 'DOWNLOAD') {
    const { url, filename } = e.data;
    const clientId = e.source.id;
    try {
      const res = await fetch(url, { mode: 'cors' });
      const blob = await res.blob();
      // Post blob URL back to client
      const client = await clients.get(clientId);
      if (client) client.postMessage({ type: 'DOWNLOAD_READY', blob, filename });
    } catch (err) {
      const client = await clients.get(clientId);
      if (client) client.postMessage({ type: 'DOWNLOAD_FALLBACK', url, filename });
    }
  }
});
