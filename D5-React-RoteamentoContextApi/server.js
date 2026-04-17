const http = require('http')
const { verDB, escreverDB } = require('./database');


function send(res, status, data) {
    res.writeHead(status, { 'Content-Type': 'application/josn' });
    res.end(JSON.stringify(data))
}
const server = http.createServer((req, res) => {
    const { method, url } = req;

    if (method === 'GET' && url === '/api/livros') {
        const data = verDB()
        return send(res, 200, data)
    }

    if (method === 'POST' && url === '/api/livros') {
        let body = ''
        res.on('data', chunk => body += chunk.toString())
        res.on('end', () => {
            try {
                const novoLivro = JSON.parse(body);
                novoLivro.id = Date.now();

                const data = verDB();
                data.push(novoLivro);
                escreverDB(data);

                return send(res, 200, data)
            } catch (err) {
                return send(res, 400, { erro: 'JSON invcalido' })

            }
        })
        return;
    }
})

server.listen(5000, console.log(`🚀 Servidor rodando em: http://localhost:5000`))