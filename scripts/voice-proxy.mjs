import http from "node:http";

const path = "/api/voice/tools";

http.createServer(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST" || req.url !== path) {
    res.writeHead(404);
    return res.end("Not found");
  }

  try {
    const chunks = [];
    let size = 0;

    for await (const chunk of req) {
      size += chunk.length;
      if (size > 16384) {
        res.writeHead(413);
        return res.end("Request too large");
      }
      chunks.push(chunk);
    }

    const response = await fetch(
      "http://127.0.0.1:3000" + path,
      {
        method: "POST",
        headers: {
          "Content-Type": req.headers["content-type"] || "",
          "Authorization": req.headers.authorization || ""
        },
        body: Buffer.concat(chunks),
        signal: AbortSignal.timeout(8000)
      }
    );

    res.writeHead(response.status, {
      "Content-Type": "application/json"
    });

    res.end(await response.text());
  } catch {
    res.writeHead(503);
    res.end("Service unavailable");
  }
}).listen(3001, "127.0.0.1", () => {
  console.log("Restricted voice proxy running on port 3001");
});