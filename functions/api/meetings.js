export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const date = url.searchParams.get('date') || new Date().toISOString().slice(0, 10);

  if (!env.FORMFAV_KEY) {
    return new Response(JSON.stringify({ error: 'FORMFAV_KEY not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const apiUrl = `https://api.formfav.com/v1/form/meetings?date=${date}&race_code=gallops`;
    const res = await fetch(apiUrl, {
      headers: { 'X-API-Key': env.FORMFAV_KEY }
    });
    const data = await res.json();
    return new Response(JSON.stringify(data), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=300'
      }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Failed to fetch meetings' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
