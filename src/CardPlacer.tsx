interface CardProps {
    nome: String;
    preco: number;
}

export function CardPlacer({nome, preco}: CardProps){
    return(
        <div className="card">
            <h3>{nome}</h3>
            <p>R${preco}</p>
            <button>Comprar</button>
        </div>
    );
}