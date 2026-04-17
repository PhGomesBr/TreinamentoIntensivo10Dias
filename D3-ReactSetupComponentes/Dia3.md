## Dia 3: React - Setup e Componentes (Frontend)

**Foco:** Criação de Projeto, Componentes Funcionais, Props, Estado Local (useState).

**Tarefas:**
--------------------------------------------------------------------------------------------------------------------------------

1.  **Setup do Projeto:** Criar um novo projeto React com `create-react-app` ou Vite. Limpar o boilerplate.

2.  **Componente Básico:** Criar um componente `Header` que exiba um título estático.

3.  **Componente com Props:** Criar um componente `ItemCard` que receba `item` (objeto com `id`, `name`, `quantity`) como prop e exiba suas informações.

4.  **Lista de Componentes:** No `App.js`, criar um estado com `useState` para uma lista de itens mock (ex: 3-4 itens).
 Renderizar uma lista de `ItemCard` usando `map`.

5.  **Interatividade Básica:** Adicionar um botão "Incrementar" em cada `ItemCard` que, ao ser clicado, atualize a `quantity` do item
 correspondente no estado do `App.js` (passar uma função de callback via props).
--------------------------------------------------------------------------------------------------------------------------------

**Desafio do Dia:** Implementar um formulário simples no `App.js` para adicionar um novo item à lista. O formulário deve ter campos para `name` e `quantity`, e um botão "Adicionar". O estado da lista deve ser atualizado corretamente.

**Pontos Críticos:** `create-react-app`/Vite, JSX, Componentes Funcionais, `props`, `useState`, `map` para renderização de listas, funções de callback para comunicação entre componentes.

npm create vite@latest frontend -- --template react
cd frontend
npm install
npm run dev