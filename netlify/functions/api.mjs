const API_ORIGIN = "https://degrao-api.adentra-demo.workers.dev";

export const config = { path: "/api/*" };

export default async function apiProxy(request) {
  const pageUrl = new URL(request.url);
  const origin = request.headers.get("origin");

  if (origin && origin !== pageUrl.origin) {
    return Response.json({ error: "Origem de solicitação não autorizada." }, { status: 403 });
  }

  const upstreamUrl = new URL(pageUrl.pathname + pageUrl.search, API_ORIGIN);
  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("content-length");

  const hasBody = !["GET", "HEAD"].includes(request.method.toUpperCase());
  const body = hasBody ? await request.arrayBuffer() : undefined;
  const upstream = await fetch(upstreamUrl, {
    method: request.method,
    headers,
    body,
    redirect: "manual"
  });

  const responseHeaders = new Headers(upstream.headers);
  responseHeaders.delete("content-length");
  responseHeaders.delete("content-encoding");

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders
  });
}
