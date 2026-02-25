// ======== FUNÇÃO AUXILIAR ========
const formatBRL = (v) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    Number(v) || 0
  );

// ======== COMPONENTE PRINCIPAL ========
export default function CardProduto({ nome, preco, imagem, descricao }) {
  return (
    <article className="card" aria-label={`Produto ${nome}`}>
      
      {/* ======== BLOCO DE FOTO ======== */}
      <div className="card__media">
        {imagem ? (
          <img
            src={imagem}
            alt={`Imagem do produto ${nome}`}
            loading="lazy"
          />
        ) : (
          <div
            className="card__placeholder"
            role="img"
            aria-label={`Imagem não disponível para ${nome}`}
          >
            Sem imagem
          </div>
        )}
      </div>

      {/* ======== BLOCO DE INFOs ======== */}
      <div className="card__body">
        <h3 className="card__title">{nome}</h3>
        <p className="card__price">{formatBRL(preco)}</p>
        {descricao && <p className="card__desc">{descricao}</p>}
      </div>
    </article>
  );
}
