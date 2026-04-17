## Dia 2: Node.js Puro - CRUD Básico e Persistência (Backend)

**Foco:** Manipulação de Arquivos (FS), CRUD em memória/arquivo, Módulos.
--------------------------------------------------------------------------------------------------------------------------------
**Tarefas:**
1.  **Módulo de Dados:** Criar um módulo `data.js` que simule um banco de dados em memória (um array de objetos).
Este módulo deve exportar funções para `getAll`, `getById`, `create`, `update` e `delete` de "itens".

2.  **Integração com Servidor:** Integrar o módulo `data.js` ao servidor HTTP do Dia 1. Criar rotas RESTful para os "itens":
    *   `GET /api/items` (listar todos)
    *   `GET /api/items/:id` (obter por ID)
    *   `POST /api/items` (criar novo)
    *   `PUT /api/items/:id` (atualizar existente)
    *   `DELETE /api/items/:id` (deletar)
3.  **Persistência em Arquivo:** Modificar o módulo `data.js` para que os dados sejam lidos de um arquivo `items.json` 
no início e salvos no mesmo arquivo a cada modificação (create, update, delete) usando o módulo `fs`.
--------------------------------------------------------------------------------------------------------------------------------

**Desafio do Dia:** Implementar validação básica para os dados recebidos nas rotas `POST` e `PUT`. 
Por exemplo, um item deve ter um campo `name` (string, não vazio) e `quantity` (número, > 0). Retornar status 400 para dados inválidos.

**Pontos Críticos:** `fs.readFile()`, `fs.writeFile()`, `path.join()`, tratamento de erros assíncronos com callbacks/Promises, modularização de código.

Repita ate vc conseguir fazer sem olhar e entenda o codigo, começe sem olhar precisou olhar no codigo ent corrija o erro termine a função e apegue o codigo 
inteiro e recomeçe