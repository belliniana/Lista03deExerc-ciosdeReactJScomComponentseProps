function PaginaDinamica({ header, conteudo, footer }) {
  return (
    <div>
      <header>{header}</header>
      <main>{conteudo}</main>
      <footer>{footer}</footer>
    </div>
  );
}
export default PaginaDinamica;
