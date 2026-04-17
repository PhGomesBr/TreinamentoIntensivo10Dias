const http = require('http' );
const { readDB, writeDB } = require('./database'); // Importa suas funções

// Função auxiliar para enviar respostas (Padrão Ouro)
function send(res, status, data) {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
}

const server = http.createServer((req, res ) => {
    const { method, url } = req; // EXTRAÇÃO DAS VARIÁVEIS (Não esqueça!)

    // Rota: GET /api/livros (Listar todos)
    if (method === 'GET' && url === '/api/livros') {
        const livros = readDB(); // Lê do arquivo
        return send(res, 200, livros);
    }

    // Rota: POST /api/livros (Adicionar um novo)
    if (method === 'POST' && url === '/api/livros') {
        let body = '';
        req.on('data', chunk => body += chunk.toString());
        req.on('end', () => {
            try {
                const novoLivro = JSON.parse(body);
                novoLivro.id = Date.now(); // Gera um ID único baseado no tempo

                const livros = readDB(); // 1. Lê os livros atuais
                livros.push(novoLivro);  // 2. Adiciona o novo
                writeDB(livros);         // 3. Salva a lista atualizada no arquivo

                return send(res, 201, novoLivro);
            } catch (err) {
                return send(res, 400, { erro: 'JSON inválido' });
            }
        });
        return; // Importante para não cair no 404 enquanto processa o corpo
    }

    // Fallback 404 (Se a rota não existir)
    if (!res.writableEnded) {
        return send(res, 404, { erro: 'Rota não encontrada' });
    }
});

server.listen(5000, () => console.log('🚀 Servidor pronto em http://localhost:5000' ));
