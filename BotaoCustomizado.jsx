function BotaoCustomizado({ texto, cor, tamanho }) {
  const estilo = {
    backgroundColor: cor,
    padding: tamanho === "grande" ? "16px" : "8px",
    color: "#fff",
    border: "none",
    cursor: "pointer"
  };

  return <button style={estilo}>{texto}</button>;
}
export default BotaoCustomizado;
