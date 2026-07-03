"use client";

import { useEffect, useState } from "react";

type Mobilizacao = {
  id: number;
  empresa: string;
  cliente: string;
  responsavel: string;
  colaboradores: number;
  status: string;
};

export default function MobilizacoesPage() {
  const [mobilizacoes, setMobilizacoes] = useState<Mobilizacao[]>([]);
  const [form, setForm] = useState({
    empresa: "",
    cliente: "",
    responsavel: "Juliana",
    colaboradores: "",
  });

  const etapas = ["demanda", "documentos", "analise", "integracao", "liberado"];

  useEffect(() => {
    const salvas = localStorage.getItem("mobilizacoes");
    if (salvas) {
      setMobilizacoes(JSON.parse(salvas));
    } else {
      setMobilizacoes([
        {
          id: 1,
          empresa: "Eletric Minas",
          cliente: "Vale",
          responsavel: "Juliana",
          colaboradores: 8,
          status: "demanda",
        },
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("mobilizacoes", JSON.stringify(mobilizacoes));
  }, [mobilizacoes]);

  const adicionar = () => {
    if (!form.empresa || !form.cliente) return;

    const nova: Mobilizacao = {
      id: Date.now(),
      empresa: form.empresa,
      cliente: form.cliente,
      responsavel: form.responsavel,
      colaboradores: Number(form.colaboradores) || 1,
      status: "demanda",
    };

    setMobilizacoes([...mobilizacoes, nova]);
    setForm({
      empresa: "",
      cliente: "",
      responsavel: "Juliana",
      colaboradores: "",
    });
  };

  const concluir = (id: number) => {
    setMobilizacoes((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;

        const atual = etapas.indexOf(m.status);
        const proximo = etapas[atual + 1] || m.status;

        return { ...m, status: proximo };
      })
    );
  };

  const filtrar = (status: string) =>
    mobilizacoes.filter((m) => m.status === status);

  return (
    <div>
      <div style={topo}>
        <div>
          <h1 style={{ color: "#2563EB" }}>📋 Mobilizações</h1>
          <p style={{ color: "#64748B" }}>
            Controle das mobilizações por etapa.
          </p>
        </div>
      </div>

      <div style={formBox}>
        <input
          placeholder="Empresa"
          value={form.empresa}
          onChange={(e) => setForm({ ...form, empresa: e.target.value })}
          style={input}
        />

        <input
          placeholder="Cliente"
          value={form.cliente}
          onChange={(e) => setForm({ ...form, cliente: e.target.value })}
          style={input}
        />

        <input
          placeholder="Qtd. colaboradores"
          value={form.colaboradores}
          onChange={(e) => setForm({ ...form, colaboradores: e.target.value })}
          style={input}
        />

        <button onClick={adicionar} style={btnPrimary}>
          + Nova Mobilização
        </button>
      </div>

      <div style={kanban}>
        <Coluna titulo="📥 Demanda" dados={filtrar("demanda")} concluir={concluir} />
        <Coluna titulo="📄 Documentos" dados={filtrar("documentos")} concluir={concluir} />
        <Coluna titulo="⏳ Em análise" dados={filtrar("analise")} concluir={concluir} />
        <Coluna titulo="🎓 Integração" dados={filtrar("integracao")} concluir={concluir} />
        <Coluna titulo="🪪 Liberado" dados={filtrar("liberado")} concluir={concluir} />
      </div>
    </div>
  );
}

function Coluna({
  titulo,
  dados,
  concluir,
}: {
  titulo: string;
  dados: Mobilizacao[];
  concluir: (id: number) => void;
}) {
  return (
    <div style={coluna}>
      <h3>{titulo} ({dados.length})</h3>

      {dados.map((m) => (
        <div key={m.id} style={card}>
          <strong>🏢 {m.empresa}</strong>
          <p>Cliente: {m.cliente}</p>
          <p>👥 {m.colaboradores} colaboradores</p>
          <p>Responsável: {m.responsavel}</p>

          {m.status !== "liberado" && (
            <button onClick={() => concluir(m.id)} style={btnSmall}>
              ✅ Concluir etapa
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

const topo = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const formBox = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap" as const,
  marginTop: "20px",
  marginBottom: "24px",
};

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #CBD5E1",
};

const btnPrimary = {
  background: "#2563EB",
  color: "white",
  border: "none",
  padding: "10px 14px",
  borderRadius: "8px",
  cursor: "pointer",
};

const kanban = {
  display: "flex",
  gap: "15px",
  overflowX: "auto" as const,
  paddingBottom: "16px",
};

const coluna = {
  minWidth: "250px",
  background: "#E2E8F0",
  padding: "12px",
  borderRadius: "14px",
};

const card = {
  background: "white",
  padding: "14px",
  borderRadius: "12px",
  marginTop: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
};

const btnSmall = {
  marginTop: "8px",
  background: "#2563EB",
  color: "white",
  border: "none",
  padding: "7px 10px",
  borderRadius: "7px",
  cursor: "pointer",
};