function Formulario({ titulo, campos }) {
  return (
    <form>
      <h3>{titulo}</h3>
      {campos.map((campo, index) => (
        <div key={index}>
          <label>{campo}</label>
          <input type="text" />
        </div>
      ))}
    </form>
  );
}
export default Formulario;
