exports.handler = async function (event) {
  const targetUrl = event.queryStringParameters && event.queryStringParameters.url;

  if (!targetUrl || !targetUrl.startsWith('https://')) {
    return {
      statusCode: 400,
      body: 'URL non valido'
    };
  }

  try {
    // Aggiunge un parametro univoco per bypassare eventuali cache intermedie
    const separator = targetUrl.includes('?') ? '&' : '?';
    const freshUrl = `${targetUrl}${separator}_nocache=${Date.now()}`;

    const response = await fetch(freshUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; EsaroTVBot/1.0; +https://www.esarotv.it)',
        'Accept': 'application/rss+xml, application/xml, text/xml, text/html, */*',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache'
      }
    });

    const bodyText = await response.text();

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        'Access-Control-Allow-Origin': '*'
      },
      body: bodyText
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: 'Errore nel recupero del feed: ' + err.message
    };
  }
};
