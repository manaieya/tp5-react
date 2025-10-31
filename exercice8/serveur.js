const http = require('http');
const PORT = process.argv[2] || 3000;
const serveur = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`Serveur en ecoute sur le port ${PORT}`);
});
serveur.listen(PORT, () => {
    console.log(`en attente http://localhost:${PORT}`);
});