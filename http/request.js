import http from "http";

const server = http.createServer((req, res) => {
  console.log(req.method);
  console.log(req.url);
  console.log(req.headers);

  req.setTimeout(2000,() => {
    console.log("Request timed out!");
    res.end("Timeout");
  });

  console.log(req.socket.remoteAddress);

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("requesrt methods");
});

server.listen(8000, () => {
  console.log("Server running on port 3000");
});
