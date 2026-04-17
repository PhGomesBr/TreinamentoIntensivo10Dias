## Dia 4: React - Efeitos Colaterais e Consumo de API (Frontend)

**Foco:** `useEffect`, Fetch API, Renderização Condicional, Tratamento de Erros.

**Tarefas:**
1.  **Consumo de API (GET):** Modificar o `App.js` para que, ao carregar, ele faça uma requisição `GET` para `/api/items` do backend (do Dia 2) usando `fetch` e atualize o estado da lista de itens com os dados recebidos.
2.  **Indicador de Carregamento:** Implementar um estado de carregamento (`isLoading`) e exibir uma mensagem "Carregando itens..." enquanto a requisição estiver pendente. Usar renderização condicional.
3.  **Tratamento de Erros:** Adicionar tratamento de erros para a requisição. Se a API retornar um erro, exibir uma mensagem "Erro ao carregar itens." e logar o erro no console.
4.  **Atualização de Itens:** Conectar o formulário de adição do Dia 3 e os botões de incremento/decremento (se houver) às rotas `POST` e `PUT` do backend, respectivamente. Após cada operação, recarregar a lista de itens da API.

**Desafio do Dia:** Implementar a funcionalidade de exclusão de um item. Adicionar um botão "Excluir" em cada `ItemCard` que, ao ser clicado, envie uma requisição `DELETE` para o backend e remova o item da lista no frontend.

**Pontos Críticos:** `useEffect` (com array de dependências vazio para `componentDidMount`), `fetch` API, `async/await`, `try/catch`, renderização condicional, comunicação frontend-backend.