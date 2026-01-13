const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8000;
const DIRECTORY = __dirname;

const server = http.createServer((req, res) => {
    let filePath = path.join(DIRECTORY, req.url === '/' ? 'index.html' : req.url);
    
    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                fs.readFile(path.join(DIRECTORY, 'index.html'), (err, content) => {
                    res.writeHead(200, { 'Content-Type': 'text/html' });
                    res.end(content);
                });
            } else {
                res.writeHead(500);
                res.end(`Server Error: ${err}`);
            }
        } else {
            let contentType = 'text/html';
            if (filePath.endsWith('.css')) contentType = 'text/css';
            if (filePath.endsWith('.js')) contentType = 'application/javascript';
            if (filePath.endsWith('.json')) contentType = 'application/json';
            if (filePath.endsWith('.png')) contentType = 'image/png';
            if (filePath.endsWith('.jpg')) contentType = 'image/jpeg';
            if (filePath.endsWith('.svg')) contentType = 'image/svg+xml';
            
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log(`\n🚀 Frontend Server Running Successfully!\n`);
    console.log(`📍 Access at: http://localhost:${PORT}`);
    console.log(`🔗 Backend API: http://localhost:3000/api/v1`);
    console.log(`📁 Serving from: ${DIRECTORY}\n`);
    console.log(`Press Ctrl+C to stop...\n`);
});
