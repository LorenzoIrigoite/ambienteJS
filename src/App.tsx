import { useState, useEffect } from 'react'

import './App.css'

interface Product{
  id: number;
  title: string;
  price: number;
}

function App(){

  const [produtos, setProdutos] = useState<Product[]>([]);
  const [carregando, setCarregados] = useState<boolean>(true);

  const searchProducts = async () =>{
    try {

      const resposta = await fetch("https://fakestoreapi.com/products");
      const dados = await resposta.json();
      setProdutos(dados);

    } catch (error) {
      console.error("Fail to search:", error);
    }
    finally{
      setCarregados(false);
    }
  };

  useEffect(() => { searchProducts(); }, []);

  return(
    <div className="container-principal">
      <h1>Catálogo Mercado</h1>
      {
        carregando ? (
          <p>Carregando produtos...</p>
        ) : (
          <div className="lista-produtos">
            {
              produtos.map((produtos) => (
                <div key = {produtos.id} className="card-produto">
                  <h3>{produtos.title}</h3>
                  <p>R${produtos.price}</p>
                </div>
              ))
            }
          </div>
        )
      }
    </div>
  )

}

export default App;