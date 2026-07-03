export default function Colaboradores() {
  return (
    <div>
      <h1>👷 Colaboradores</h1>

      <button style={btn}>+ Novo Colaborador</button>

      <div style={card}>
        <h3>João Silva</h3>
        <p>Empresa: Eletric Minas</p>
        <p>ASO: ✔</p>
        <p>NR10: ✔</p>
        <p>NR35: ✔</p>
      </div>
    </div>
  );
}

const btn = {
  margin: "20px 0",
  background: "#2563EB",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: 10,
};

const card = {
  background: "white",
  padding: 20,
  borderRadius: 14,
};