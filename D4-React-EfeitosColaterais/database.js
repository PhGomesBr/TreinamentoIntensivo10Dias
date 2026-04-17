const fs = require('fs');
const path = require('path');

const rotaDB = path.join(__dirname, 'db.json');
// FUNÇÃO PARA LER (Transforma o arquivo em Array de objetos)
function lerDB() {
    try {
        // 1. Lê o arquivo como texto (string)
        const texto = fs.readFileSync(rotaDB, 'utf-8');
        // 2. Transforma o texto em Array/Objeto JS
        return JSON.parse(texto);
    } catch (err) {
        // Se o arquivo não existir ou der erro, retorna um array vazio
        return [];
    }
}

// FUNÇÃO PARA ESCREVER (Transforma o Array em texto e salva no arquivo)
function escreverDB(data) {
    try {
        // 1. Transforma o Array em texto bonito (JSON)
        const dataJson = JSON.stringify(data, null, 2);
        // 2. Salva esse texto no arquivo
        fs.writeFileSync(rotaDB, dataJson);

    } catch (err) {
        console.error('Erro ao salvar no bancp', err);
    }
}

module.exports = { lerDB, escreverDB };
