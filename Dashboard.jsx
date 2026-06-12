function Dashboard({ titulo, totalUsuarios, totalVendas }) {
  return (
    <div>
      <h2>{titulo}</h2>
      <p>Usuários: {totalUsuarios}</p>
      <p>Vendas: {totalVendas}</p>
    </div>
  );
}
export default Dashboard;
