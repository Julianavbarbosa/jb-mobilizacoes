import Link from "next/link";

export default function Sidebar() {
  return (
    <aside
      style={{
        width: "230px",
        minHeight: "100vh",
        background: "#0F172A",
        color: "white",
        padding: "24px 18px",
        boxSizing: "border-box",
      }}
    >
      <h2 style={{ color: "#60A5FA", marginBottom: "34px" }}>
        JB<br />Mobilizações
      </h2>

      <nav style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <Link href="/" style={link}>🏠 Dashboard</Link>
        <Link href="/mobilizacoes" style={link}>📋 Mobilizações</Link>
        <Link href="/empresa" style={link}>🏢 Empresas</Link>
        <Link href="/colaboradores" style={link}>👷 Colaboradores</Link>
        <Link href="/documentos" style={link}>📄 Documentos</Link>
        <Link href="/clientes" style={link}>🏭 Clientes</Link>
        <Link href="/relatorios" style={link}>📊 Relatórios</Link>
      </nav>
    </aside>
  );
}

const link = {
  color: "white",
  textDecoration: "none",
  fontSize: "15px",
  fontWeight: 500,
};