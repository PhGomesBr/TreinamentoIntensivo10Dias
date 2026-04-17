## Dia 1: Fundamentos Sólidos - Node.js Puro (Backend)

**Foco:** Servidor HTTP, Roteamento Básico, Manipulação de Requisições.

------------------------------------------------------------------------------------------------------------------------------
**Tarefas:**
1.  **Configuração do Ambiente:** Instalar Node.js, npm/yarn. Criar estrutura de pastas para o projeto backend.

2.  **Servidor HTTP Básico:** Criar um servidor HTTP usando o módulo `http` do Node.js.
 O servidor deve responder com "Hello World" em `/`.

3.  **Roteamento Manual:** Implementar um roteador manual que trate as rotas 
`/api/status` (GET, retorna `{ status: 'ok' }`) e `/api/info` (GET, retorna `{ version: '1.0', author: 'YourName' }`).

4.  **Parsing de JSON:** Criar uma rota `/api/data` (POST) que receba um JSON no corpo da  requisição, 
faça o parsing e retorne o JSON recebido com um status 200. Implementar tratamento de erro para JSON inválido (status 400).
--------------------------------------------------------------------------------------------------------------------------------

**Desafio do Dia:** Criar um servidor Node.js puro que, ao receber uma requisição POST em `/api/echo`, retorne o corpo da requisição (JSON) e o método HTTP utilizado. Se o JSON for inválido, retorne um erro 400.

**Pontos Críticos:** Entendimento do `http.createServer`, `req.url`, `req.method`, `req.on('data')`, `req.on('end')`, `JSON.parse()`, `JSON.stringify()`, `res.writeHead()`, `res.end()`.


repetir ate virar brincadeira de criança
Para vencer a WorldSkills na Skill #17, você precisa de mais do que conhecimento básico; 
precisa de memória muscular, velocidade de execução e rigor técnico

Dica de Ouro: Na WorldSkills, os avaliadores usam scripts automatizados para testar sua API. 
Se você errar um status code (ex: mandar 200 em vez de 201 no POST), você perde pontos preciosos. 
Seja rigoroso com os padrões HTTP.