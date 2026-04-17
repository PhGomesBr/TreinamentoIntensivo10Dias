import React, { useEffect,useState } from 'react'

const ItemCard = () => {
    const [livros, setLivros] = useState([
        { id: Date.now(), title: 'livro antigo', quantidade: 12 }
    ]);

    useEffect(()=>{
        console.log('oi algo mudou ')
    })
    useEffect(()=>{
        alert('Benvindo ao site ')
    },[])
    const addLivro = () => {
        const novolivro = { id: Date.now(), title: 'livro aleatrio', quantidade: 209 }
        setLivros([...livros, novolivro]);
    }
    const removeLivro = (id) => {
        const novaLista = livros.filter(l => l.id !== id);
        setLivros(novaLista);
    }
    const addQuantidade = (id) => {
        const novaLista = livros.map(livro => {
            if (livro.id === id) {
                return {
                    ...livro,
                    quantidade: livro.quantidade + 1
                }
            }
            return livro
        })
        setLivros(novaLista)

    }
    return (
        <div>
            <button onClick={addLivro}>Adicionar livro</button>
            <ul>
                {livros.map(livro => (
                    <li key={livro.id}>
                        {livro.title} {livro.quantidade}
                        <button onClick={() => addQuantidade(livro.id)}> Adicionar quantidade</button>
                        <button onClick={() => removeLivro(livro.id)}>Remover</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default ItemCard