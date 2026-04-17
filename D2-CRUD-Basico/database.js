const fs = require('fs');
const path = require('path');

// Caminho para o arquivo onde os dados serão salvos
const DB_PATH = path.join(__dirname, 'db.json');

// Função para LER o que está no arquivo
function readDB() {
    try {
        const data = fs.readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(data); // Transforma texto em Array de objetos
    } catch (err) {
        return []; // Se o arquivo não existir, retorna um array vazio
    }
}

// Função para SALVAR no arquivo
function writeDB(data) {
    const jsonData = JSON.stringify(data, null, 2); // Transforma Array em texto bonito
    fs.writeFileSync(DB_PATH, jsonData); // Escreve no arquivo
}

// Exporta as funções para o server.js usar
module.exports = { readDB, writeDB };
