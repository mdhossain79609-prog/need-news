const FEEDS = {
  prothomalo: "https://www.prothomalo.com/stories.rss"
};

export default {
  async fetch(request) {
    const url = new URL(request.url);

    const cors = {
      "Access-Control-Allow-Origin": "*"
    };

    if (url.pathname === "/health") {
      return Response.json({
        status: "ok",
        service: "NEED NEWS API"
      }, { headers: cors });
    }

    if (url.pathname === "/rss") {
      const source = url.searchParams.get("source");
      const feed = FEEDS[source];

      if (!feed) {
        return Response.json({
          error: "Unknown source"
        }, { status: 400, headers: cors });
      }

      try {
        const response = await fetch(feed);

        if (!response.ok) {
          return Response.json({
            error: "RSS source unavailable"
          }, { status: 502, headers: cors });
        }

        return new Response(await response.text(), {
          headers: {
            ...cors,
            "Content-Type": "application/xml; charset=utf-8"
          }
        });
      } catch {
        return Response.json({
          error: "RSS fetch failed"
        }, { status: 502, headers: cors });
      }
    }

    return Response.json({
      service: "NEED NEWS API",
      endpoints: ["/health", "/rss?source=prothomalo"]
    }, { headers: cors });
  }
};
