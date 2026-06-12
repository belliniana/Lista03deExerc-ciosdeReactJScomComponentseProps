function TabelaGenerica({ colunas, dados }) {
  return (
    <table border="1">
      <thead>
        <tr>
          {colunas.map((col, index) => (
            <th key={index}>{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {dados.map((linha, index) => (
          <tr key={index}>
            {colunas.map((col, i) => (
              <td key={i}>{linha[col]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default TabelaGenerica;
