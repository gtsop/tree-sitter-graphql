const http = require("http");

// Define the port
const PORT = 443;

// Create the server
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("Server B secure");
  console.log("https://google.com");
});

// Start the server
server.listen(PORT, () => {
  console.log(`Server running at https://localhost:${PORT}/`);
});

