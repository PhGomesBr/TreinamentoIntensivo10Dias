const fs = require('fs');
const path = require('path');

const rotaDB = path.join(__dirname, 'db.json');

function verDB(){
    try{
        const data = fs.readFileSync(rotaDB, 'utf-8');
        return JSON.parse(data);
    }catch (err){
        return[]
    }
}

function escreverDB(data){
    try{
        const dataJson = JSON.stringify(rotaDB, null, 2)
        fs.writeFileSync(rotaDB,dataJson)
    }catch(err){
        console.error('Erro ao salvar no baco', err);
    }
}

module.exports = {verDB, escreverDB};