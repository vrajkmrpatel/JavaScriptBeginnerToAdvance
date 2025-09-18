// SIMPLE NODE JS SERVER

// const http = require('http');

// const server = http.createServer((req, res) => {
//     res.writeHead(200, {'Content-Type' : 'text/plain'});
//     res.end('Hello, World!');
// });

// server.listen(3000, ()=> {
//     console.log('Server is running at http://localhost:3000');
// });

// SIMPLE EXPRESS SERVER

const express = require('express')

const app = express();

app.get('/', (req, res) => {
    res.send('Hello, World! from Express App');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is runnig on http://localhost:${PORT}`);
});