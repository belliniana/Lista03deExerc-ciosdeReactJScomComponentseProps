function Modal({ titulo, conteudo, rodape }) {
  return (
    <div style={{ border: "1px solid black", padding: 16 }}>
      <h3>{titulo}</h3>
      <div>{conteudo}</div>
      <footer>{rodape}</footer>
    </div>
  );
}
export default Modal;
