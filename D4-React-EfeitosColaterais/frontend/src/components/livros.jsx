import React, { useState, useEffect } from 'react'

const Livros = () => {
    const [livros, setLivros] = useState([]);
    const [loading, setLoading] = useState(true);   // controla carregamento
    const [erro, setErro] = useState(null);         // controla erro

    const api = 'http://localhost:5000/api/livros';

    useEffect(() => {
        fetch(api)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Erro na requisição');
                }
                return res.json();
            })
            .then(json => {
                setLivros(json);
                setLoading(false);
            })
            .catch(err => {
                setErro(err.message);
                setLoading(false);
            });
    }, []);

    const removerLivro = async(id) =>{
        await fetch(`${api}/${id}`,{
            method: 'DELETE'
        });

        //atualiza a lista na tela
        setLivros(livros.filter(l => l.id !== id));
    }
    
    if (loading) return <p>Carregando...</p>;
    if (erro) return <p>{erro}</p>; console.log('erro ao carregar itens');

    return (
        <div>
            <button>Adicionar</button>
            <ul>
                {livros.map(livro => (
                    <li key={livro.id}>
                        <strong>{livro.title}</strong><br />
                        {livro.author} • {livro.year} • {livro.genre}
                        <button onClick={()=> removerLivro(livro.id)}>Remover</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Livros