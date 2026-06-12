function ListaFiltrada({ lista, criterio }) {
  const filtrada = lista.filter(item => item.includes(criterio));

  return (
    <ul>
      {filtrada.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
export default ListaFiltrada;
