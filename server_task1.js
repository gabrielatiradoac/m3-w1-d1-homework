const http = require("http");

const hostname = "localhost";
const port = 5000;

const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0];

  if (url === "/") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Home Page.");
  } else if (url === "/about") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("About Page.");
  } else if (url === "/contact") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Contact Page.");
  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain");
    res.end("Invalid Request!");
  }
});

server.listen(port, hostname, () => {
  console.log("The NodeJS server on port 5000 is now running....");
});
