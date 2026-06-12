import CardProduto from "./CardProduto";

function ListaProdutos({ produtos }) {
  return (
    <div>
      {produtos.map((p, index) => (
        <CardProduto
          key={index}
          nome={p.nome}
          preco={p.preco}
          descricao={p.descricao}
        />
      ))}
    </div>
  );
}
export default ListaProdutos;
