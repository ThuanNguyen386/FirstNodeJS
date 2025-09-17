var http = require("http");

http.createServer(function (request, response) {
    response.writeHead(200, { 'Content-Type': 'text/plain' })
    response.end("HelloWorld!\n");
}).listen(8081);

console.log('Server dang chay tai http://127.0.0.1:8081');