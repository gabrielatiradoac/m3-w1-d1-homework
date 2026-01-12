const http = require("http");
const fs = require("fs");
const path = require("path");

const hostname = "localhost";
const port = 5000;

function serveHtml(res, filename) {
  const filePath = path.join(__dirname, filename);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "text/plain");
      res.end("Server error reading file.");
      return;
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0];

  if (url === "/home" || url === "/") {
    serveHtml(res, "home.html");
  } else if (url === "/about") {
    serveHtml(res, "about.html");
  } else if (url === "/contact") {
    serveHtml(res, "contact.html");
  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain");
    res.end("Invalid Request!");
  }
});

server.listen(port, hostname, () => {
  console.log("The NodeJS server on port 5000 is now running....");
});
