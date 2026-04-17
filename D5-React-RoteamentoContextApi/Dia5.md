## Dia 5: React - Roteamento e Context API (Frontend)

**Foco:** `react-router-dom`, Context API para estado global.

**Tarefas:**
1.  **Configuração de Rotas:** Instalar `react-router-dom`. Criar rotas para:
    *   `/` (Home - lista de itens)
    *   `/item/:id` (Detalhes do Item - exibir informações de um item específico)
    *   `/item/new` (Criar Novo Item - formulário de adição)
2.  **Navegação:** Implementar navegação entre as rotas usando `Link` e `useNavigate`.
3.  **Context API:** Criar um `ItemsContext` que gerencie o estado da lista de itens e as funções de CRUD (fetch, add, update, delete). O `App.js` deve prover este contexto, e os componentes `ItemCard`, `ItemList`, `ItemForm` devem consumir o contexto.

**Desafio do Dia:** Na página de detalhes do item (`/item/:id`), permitir a edição do item. O formulário de edição deve ser pré-preenchido com os dados do item e, ao ser submetido, enviar uma requisição `PUT` para o backend e atualizar o contexto.

**Pontos Críticos:** `BrowserRouter`, `Routes`, `Route`, `Link`, `useParams`, `useNavigate`, `createContext`, `useContext`, `Provider`.