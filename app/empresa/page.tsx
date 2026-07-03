export default function EmpresaPage() {
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <div>
          <h1 style={{ color: "#2563EB", margin: 0 }}>🏢 Empresas</h1>
          <p style={{ color: "#64748B" }}>
            Gerencie as empresas cadastradas no sistema.
          </p>
        </div>

        <button style={btn}>+ Nova Empresa</button>
      </div>

      <div style={grid}>
        <EmpresaCard
          nome="Eletric Minas"
          cnpj="12.345.678/0001-00"
          cidade="Ouro Branco - MG"
          status="Ativa"
        />

        <EmpresaCard
          nome="ABC Engenharia"
          cnpj="98.765.432/0001-00"
          cidade="Conselheiro Lafaiete - MG"
          status="Ativa"
        />

        <EmpresaCard
          nome="XYZ Serviços"
          cnpj="11.222.333/0001-00"
          cidade="Belo Horizonte - MG"
          status="Pendente"
        />
      </div>
    </div>
  );
}

function EmpresaCard({
  nome,
  cnpj,
  cidade,
  status,
}: {
  nome: string;
  cnpj: string;
  cidade: string;
  status: string;
}) {
  return (
    <div style={card}>
      <h3 style={{ marginTop: 0 }}>{nome}</h3>

      <p><strong>CNPJ:</strong> {cnpj}</p>
      <p><strong>Cidade:</strong> {cidade}</p>

      <span
        style={{
          background: status === "Ativa" ? "#DCFCE7" : "#FEF3C7",
          color: status === "Ativa" ? "#166534" : "#92400E",
          padding: "4px 10px",
          borderRadius: "999px",
          fontSize: "12px",
          fontWeight: "bold",
        }}
      >
        {status}
      </span>

      <div style={{ marginTop: "20px" }}>
        <button style={btnSecundario}>Ver Detalhes</button>
      </div>
    </div>
  );
}

const btn = {
  background: "#2563EB",
  color: "white",
  border: "none",
  padding: "10px 18px",
  borderRadius: "10px",
  cursor: "pointer",
};

const btnSecundario = {
  background: "#EFF6FF",
  color: "#2563EB",
  border: "1px solid #BFDBFE",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
  gap: "20px",
};

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "16px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
};