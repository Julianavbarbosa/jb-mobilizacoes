export default function Documentos() {
  return (
    <div>
      <h1>📄 Documentos</h1>

      <table style={table}>
        <thead>
          <tr>
            <th>Documento</th>
            <th>Empresa</th>
            <th>Validade</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>PCMSO</td>
            <td>Eletric Minas</td>
            <td>12/12/2026</td>
            <td>🟢</td>
          </tr>

          <tr>
            <td>PGR</td>
            <td>Eletric Minas</td>
            <td>01/01/2027</td>
            <td>🟢</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

const table = {
  width: "100%",
  background: "white",
  borderRadius: 14,
};