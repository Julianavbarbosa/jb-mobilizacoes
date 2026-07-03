export default function Dashboard() {
  return (
    <div>
      <div style={topbar}>
        <div>
          <h1 style={title}>Bom dia, Juliana! 👋</h1>
          <p style={subtitle}>Sexta-feira, 03 de julho de 2026</p>
        </div>

        <input placeholder="🔎 Pesquisar..." style={search} />
      </div>

      <div style={summaryGrid}>
        <Resumo titulo="Mobilizações Ativas" valor="18" cor="#2563EB" />
        <Resumo titulo="Urgentes" valor="3" cor="#EF4444" />
        <Resumo titulo="Integrações Hoje" valor="4" cor="#16A34A" />
        <Resumo titulo="Pendências" valor="7" cor="#F59E0B" />
        <Resumo titulo="Documentos Vencendo" valor="8" cor="#7C3AED" />
      </div>

      <div style={mainGrid}>
        <Painel titulo="📅 Próximas Integrações">
          <Linha horario="09:00" titulo="Vale S.A." texto="João Silva" />
          <Linha horario="11:00" titulo="Mosaic Fertilizantes" texto="Pedro Santos" />
          <Linha horario="15:30" titulo="Gerdau" texto="Maria Oliveira" />
        </Painel>

        <Painel titulo="⚠️ Pendências">
          <Item texto="Corrigir documentação da Vale" tag="Urgente" />
          <Item texto="Agendar integração da Mosaic" tag="Alta" />
          <Item texto="ASO de João vence amanhã" tag="Alta" />
          <Item texto="NR35 de Pedro vence em 3 dias" tag="Média" />
        </Painel>

        <Painel titulo="📄 Documentos Vencendo">
          <Item texto="PCMSO - ABC Engenharia" tag="5 dias" />
          <Item texto="ASO - 7 colaboradores" tag="7 dias" />
          <Item texto="NR10 - 3 colaboradores" tag="10 dias" />
          <Item texto="PPR - XYZ Serviços" tag="15 dias" />
        </Painel>
      </div>

      <div style={tableBox}>
        <h2 style={sectionTitle}>📋 Últimas Mobilizações</h2>

        <table style={table}>
          <thead>
            <tr>
              <th style={th}>Código</th>
              <th style={th}>Empresa</th>
              <th style={th}>Cliente</th>
              <th style={th}>Status</th>
              <th style={th}>Prazo</th>
              <th style={th}>Responsável</th>
            </tr>
          </thead>
          <tbody>
            <Tabela codigo="MOB-000154" empresa="Eletric Minas" cliente="Vale S.A." status="Análise" prazo="15/07/2026" />
            <Tabela codigo="MOB-000153" empresa="ABC Engenharia" cliente="Mosaic" status="Documentação" prazo="20/07/2026" />
            <Tabela codigo="MOB-000152" empresa="XYZ Serviços" cliente="Gerdau" status="Integração" prazo="10/07/2026" />
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Resumo({ titulo, valor, cor }: { titulo: string; valor: string; cor: string }) {
  return (
    <div style={resumoCard}>
      <div style={{ ...iconBox, background: cor }}></div>
      <p>{titulo}</p>
      <strong style={{ fontSize: 32 }}>{valor}</strong>
    </div>
  );
}

function Painel({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div style={panel}>
      <h2 style={sectionTitle}>{titulo}</h2>
      {children}
    </div>
  );
}

function Linha({ horario, titulo, texto }: { horario: string; titulo: string; texto: string }) {
  return (
    <div style={line}>
      <strong>{horario}</strong>
      <div>
        <b>{titulo}</b>
        <p style={small}>{texto}</p>
      </div>
    </div>
  );
}

function Item({ texto, tag }: { texto: string; tag: string }) {
  return (
    <div style={item}>
      <span>{texto}</span>
      <b style={tagStyle}>{tag}</b>
    </div>
  );
}

function Tabela({ codigo, empresa, cliente, status, prazo }: any) {
  return (
    <tr>
      <td style={td}>{codigo}</td>
      <td style={td}>{empresa}</td>
      <td style={td}>{cliente}</td>
      <td style={td}><span style={statusStyle}>{status}</span></td>
      <td style={td}>{prazo}</td>
      <td style={td}>Juliana</td>
    </tr>
  );
}

const topbar = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const title = { fontSize: 32, margin: 0, color: "#0F172A" };
const subtitle = { color: "#64748B" };

const search = {
  padding: "14px",
  width: 260,
  borderRadius: 12,
  border: "1px solid #E2E8F0",
};

const summaryGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(5, 1fr)",
  gap: 16,
  marginTop: 24,
};

const resumoCard = {
  background: "white",
  borderRadius: 16,
  padding: 20,
  boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
};

const iconBox = {
  width: 42,
  height: 42,
  borderRadius: 12,
};

const mainGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  gap: 16,
  marginTop: 20,
};

const panel = {
  background: "white",
  borderRadius: 16,
  padding: 20,
  boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
};

const sectionTitle = {
  fontSize: 18,
  marginBottom: 16,
};

const line = {
  display: "flex",
  gap: 20,
  marginBottom: 18,
};

const small = {
  margin: 0,
  color: "#64748B",
  fontSize: 13,
};

const item = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: 16,
};

const tagStyle = {
  background: "#FEF3C7",
  color: "#B45309",
  padding: "4px 8px",
  borderRadius: 999,
  fontSize: 12,
};

const tableBox = {
  background: "white",
  borderRadius: 16,
  padding: 20,
  marginTop: 20,
  boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
};

const table = {
  width: "100%",
  borderCollapse: "collapse" as const,
};

const th = {
  textAlign: "left" as const,
  padding: 12,
  color: "#64748B",
  borderBottom: "1px solid #E2E8F0",
};

const td = {
  padding: 12,
  borderBottom: "1px solid #E2E8F0",
};

const statusStyle = {
  background: "#DBEAFE",
  color: "#2563EB",
  padding: "4px 8px",
  borderRadius: 999,
  fontSize: 12,
};