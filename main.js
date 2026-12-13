const http = require("http");
const handler = require("./api/index.js");

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  req.query = Object.fromEntries(parsedUrl.searchParams);

  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (data) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(data));
  };
  res.send = (data) => {
    res.end(typeof data === "object" ? JSON.stringify(data) : String(data));
  };

  await handler(req, res);
});

server.listen(3000, () => {
  console.log("Server chalu ho gaya: http://localhost:3000");
});
