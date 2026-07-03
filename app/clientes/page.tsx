export default function Clientes() {
  return (
    <div>
      <h1>🏭 Clientes</h1>

      <div style={grid}>
        <Card nome="Vale" />
        <Card nome="Mosaic" />
        <Card nome="Gerdau" />
        <Card nome="ArcelorMittal" />
      </div>
    </div>
  );
}

function Card({ nome }: any) {
  return (
    <div style={card}>
      <h3>{nome}</h3>
      <p>Portal</p>
      <p>Checklist</p>
      <p>Responsável</p>
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
  gap: 20,
};

const card = {
  background: "white",
  padding: 20,
  borderRadius: 14,
};