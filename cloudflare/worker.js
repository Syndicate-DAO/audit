const ORIGIN = 'https://syndicate-dao.github.io/audit';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/audit') {
      url.pathname = '/audit/';
      return Response.redirect(url.toString(), 301);
    }
    if (!url.pathname.startsWith('/audit/')) return fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405 });
    }
    const target = ORIGIN + url.pathname.slice('/audit'.length) + url.search;
    return fetch(target, { method: request.method, redirect: 'follow' });
  },
};
