export default function Relatorios() {
  return (
    <div>
      <h1>📊 Relatórios</h1>

      <div style={grid}>
        <Card titulo="Mobilizações" valor="18" />
        <Card titulo="Liberadas" valor="11" />
        <Card titulo="Pendentes" valor="7" />
        <Card titulo="Tempo Médio" valor="6 dias" />
      </div>
    </div>
  );
}

function Card({ titulo, valor }: any) {
  return (
    <div style={card}>
      <h2>{valor}</h2>
      <p>{titulo}</p>
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))",
  gap: 20,
};

const card = {
  background: "white",
  padding: 20,
  borderRadius: 14,
};