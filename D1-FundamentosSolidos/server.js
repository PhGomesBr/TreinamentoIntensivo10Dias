const http = require('http');

const livros = [];

// Helper para respostas - Centraliza o cabeçalho e o fim da resposta
function send(res, statusCode, data) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(data));
}

// Coleta o corpo da requisição com segurança
const getBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
            // Segurança: Limita o tamanho do body (ex: 1MB) para evitar ataques de memória
            if (body.length > 1e6) req.destroy();
        });
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch {
                reject(new Error('JSON inválido'));
            }
        });
    });
};
const server = http.createServer(async (req, res) => {
    const { method, url } = req;


    // Rota: GET /api/status
    if (method === 'GET' && url === '/api/status') {
        return send(res, 200, { status: 'ok' });
    }

    // Rota: GET /api/info
    if (method === 'GET' && url === '/api/info') {
        return send(res, 200, { version: '1.0', author: 'Manus Trainer' });
    }


    // Rota: POST /api/data
    if (method === 'POST' && url === '/api/data') {
        try {
            const body = await getBody(req);
            if (!body.author || !body.version) {
                return send(res, 400, { erro: 'Campos obrigatórios: author, version' });
            }
            const novo = { id: Date.now(), ...body };
            livros.push(novo);
            return send(res, 201, novo);
        } catch (err) {
            return send(res, 400, { erro: err.message });
        }
    }

    // FALLBACK: Se chegou aqui, nenhuma rota bateu. 404 obrigatório.
    return send(res, 404, { erro: 'Rota não encontrada' });

})

const PORT = 5000;
server.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});