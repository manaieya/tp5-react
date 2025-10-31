const fs = require('fs');
console.log("attendez un peu...");
fs.readFile('data.txt', 'utf8', (err, data) => {
    if (err) {
        console.error("Erreur lors de la lecture du fichier :", err);
        return;
    }
console.log("Contenu:");
    console.log(data);
});