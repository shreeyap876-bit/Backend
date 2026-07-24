

const http = require("http"); //server create

let Tasks = [
  {
    id: 1,
    name: "install Node.js",
    priority: "high",
    completed: false,
  },
];

const server = http.createServer((req, res) => { // server create

  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Server is running");
  }

  else if (req.method === "GET" && req.url === "/task") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(Tasks));
  }

  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Page Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});