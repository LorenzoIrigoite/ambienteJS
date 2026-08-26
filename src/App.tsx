import { useState, useEffect } from 'react'
import { CardPlacer } from './CardPlacer';
import './App.css'

interface Product{
  id: number;
  title: string;
  price: number;
}

function App(){

  const [produtos, setProdutos] = useState<Product[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);

  const searchProducts = async () => {
    try {
      const resposta = await fetch("https://fakestoreapi.com/products");
      if (!resposta.ok) throw new Error("Falha na resposta");
      const dados = await resposta.json();
      setProdutos(dados);
    } catch (error) {
      console.error("Fail to search:", error);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => { searchProducts(); }, []);

  return(
    <div className="container-principal">
      <h1>Catálogo Mercado</h1>
      {
        carregando ? (
          <p className="carregando">Carregando produtos...</p>
        ) : (
          <div className="lista-produtos">
           {produtos.map((produto) => (
            <CardPlacer key={produto.id} nome={produto.title} preco={produto.price} />
              )
             )
           }
          </div>
        )
      }
    </div>
  )

}

export default App;