
import React, { useEffect, useState } from "react";
import CardProduto from "../components/CardProduto.jsx";

const MOCK = [
  {
    id: 1,
    nome: "Tapete Básico Redondo",
    preco: 89.9,
    imagem: "",
    descricao: "Modelo funcional para sala ou quarto.",
  },
  {
    id: 2,
    nome: "Tapete Básico Retangular — 60x40",
    preco: 149.5,
    imagem: "",
    descricao: "Arte em pixel, edição limitada.",
  },
];

export default function Catalogo() {
  {/* ======== ESTADOS ======== */}
  const [produtos, setProdutos] = useState(null);
  const [form, setForm] = useState({
    nome: "",
    preco: "",
    imagem: "",
    descricao: "",
  });
  const [erro, setErro] = useState("");

  {/* ======== CARREGAMENTO SIMULADO ======== */}
  useEffect(() => {
    const timer = setTimeout(() => {
      setProdutos(MOCK);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  {/* ======== MANIPULAÇÃO DO FORMULÁRIO ======== */}
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro("");

    if (!form.nome.trim()) return setErro("Informe o nome do produto.");
    if (!form.preco || Number(form.preco) <= 0)
      return setErro("Informe um preço válido.");
    if (!form.descricao.trim())
      return setErro("Informe a descrição do produto.");

    const novo = {
      id: Date.now(),
      nome: form.nome.trim(),
      preco: Number(form.preco),
      imagem: form.imagem.trim(),
      descricao: form.descricao.trim(),
    };

    setProdutos((list) => [novo, ...(list || [])]);
    setForm({ nome: "", preco: "", imagem: "", descricao: "" });
  };

  {/* ======== ESTADO DE CARREGAMETO ======== */}
  if (produtos === null) {
    return (
      <div className="container">
        <h1>Catálogo</h1>
        <div className="loading">carregando...</div>
      </div>
    );
  }

  {/* ======== RENDERIZAÇÃO PRINCIPAL ======== */}
  return (
    <div className="container">
      <h1>Catálogo</h1>

      {/* ======== FORMULÁRIO ======== */}
      <section className="card form">
        <h2>Adicionar produto</h2>
        <form onSubmit={handleSubmit} className="grid" aria-label="Formulário de cadastro de produto">
          <label className="field">
            <span>Nome*</span>
            <input
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex.: Tapete Pixel 60x40"
              required
            />
          </label>

          <label className="field">
            <span>Preço (R$)*</span>
            <input
              type="number"
              name="preco"
              step="0.01"
              min="0"
              value={form.preco}
              onChange={handleChange}
              placeholder="149.90"
              required
            />
          </label>

          <label className="field">
            <span>URL da imagem (opcional)</span>
            <input
              type="url"
              name="imagem"
              value={form.imagem}
              onChange={handleChange}
              placeholder="https://..."
            />
          </label>

          <label className="field field--full">
            <span>Descrição*</span>
            <textarea
              name="descricao"
              rows="3"
              value={form.descricao}
              onChange={handleChange}
              placeholder="Breve descrição do produto"
              required
            />
          </label>

          {erro && (
            <p className="error" role="alert" aria-live="assertive">
              {erro}
            </p>
          )}

          <div className="actions">
            <button
              type="submit"
              className="btn"
              aria-label="Adicionar novo produto ao catálogo"
            >
              Adicionar
            </button>
          </div>
        </form>
      </section>

      {/* ======== LISTAGEM DE PRODUTOS ========  */}
      <section aria-label="Lista de produtos cadastrados">
        <h2 className="mt">Produtos</h2>
        {produtos.length === 0 ? (
          <p>Nenhum produto cadastrado ainda.</p>
        ) : (
          <div className="grid grid--cards">
            {produtos.map((p) => (
              <CardProduto key={p.id} {...p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
