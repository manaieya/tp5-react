const http = require('http');
const PORT = 4000;
const serveur = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Serveur mis à jour sans redemarrage manuel');
});
serveur.listen(PORT, () => {
    console.log(`en attente sur http://localhost:${PORT}`);
});