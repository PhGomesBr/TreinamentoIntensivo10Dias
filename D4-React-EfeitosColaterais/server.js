const http = require('http');
const { lerDB, escreverDB } = require('./database');

function send(res, status, data) {
    res.writeHead(status, {
        'Content-Type': 'application/json'
    });
    res.end(JSON.stringify(data));
}
const server = http.createServer(async (req, res) => {
    // CORS básico
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
    }
    const { method, url } = req;

    if (method === 'GET' && url === '/api/livros') {
        const data = lerDB();
        return send(res, 200, data);
    }
    if (method === 'POST' && url === '/api/livros') {
        let body = ''
        req.on('data', chunk => body += chunk.toString());
        req.on('end', () => {
            try {
                const novoLivro = JSON.parse(body);
                novoLivro.id = Date.now();

                const livros = lerDB(); //1. ler o banco 
                livros.push(novoLivro);//2. colocar o novo item na variavel dele 
                escreverDB(livros);//3. add no banco

                return send(res, 200, livros)
            } catch (err) {
                return send(res, 400, { erro: 'JSON invcalido' })
            }
        })
        return;
    }

    if (method === 'PUT' && url.startsWith('/api/livros/')) {
        const id = parseInt(url.split('/')[3]);
        let body = '';

        req.on('data', chunk => body += chunk.toString()); 
        req.on('end', () => {
            try {
                const dadosNovos = JSON.parse(body);
                const livros = lerDB();

                // 1. Encontrar a POSIÇÃO do livro na lista
                const index = livros.findIndex(l => l.id === id);

                if (index === -1) {
                    return send(res, 404, { erro: 'Livro não encontrado' });
                }

                // 2. Atualizar o livro naquela posição específica
                // Mantemos o ID original e trocamos o resto
                livros[index] = { ...livros[index], ...dadosNovos };

                // 3. Salvar a lista inteira de novo
                escreverDB(livros);

                return send(res, 200, livros[index]);
            } catch (err) {
                return send(res, 400, { erro: 'JSON inválido' });
            }
        });
        return;
    }


    if (method === 'DELETE' && url.startsWith('/api/livros/')) {
        const id = parseInt(url.split('/')[3]);

        const livros = lerDB();
        const livro = livros.find(l => l.id === id);

        if (!livro) return send(res, 404, { erro: 'livro não encontrado' });

        const novaLista = livros.filter(l => l.id !== id);
        escreverDB(novaLista);

        return send(res, 200, { mensagem: 'livro deletado' });
    }


    if (!res.writableEnded) {
        return send(res, 404, { erro: 'Rota não encontrada' });
    }
})

server.listen(5000, () => console.log('🚀 Servidor pronto em http://localhost:5000'));

