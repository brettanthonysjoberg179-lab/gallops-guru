export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const meetingId = url.searchParams.get('meeting');
  const race = url.searchParams.get('race');

  if (!env.FORMFAV_KEY) {
    return new Response(JSON.stringify({ error: 'FORMFAV_KEY not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  if (!meetingId) {
    return new Response(JSON.stringify({ error: 'meeting param required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    let apiUrl = `https://api.formfav.com/v1/form?meeting=${meetingId}`;
    if (race) apiUrl += `&race=${race}`;
    const res = await fetch(apiUrl, {
      headers: { 'X-API-Key': env.FORMFAV_KEY }
    });
    const data = await res.json();
    return new Response(JSON.stringify(data), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=120'
      }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Failed to fetch form' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
