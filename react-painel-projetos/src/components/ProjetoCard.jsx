import StatusBadge from "./StatusBadge";
import TecnologiaTag from "./TecnologiaTag";

function ProjetoCard({ titulo, descricao, responsavel, status, tecnologias, destaque }) {
  return (
    <article className={destaque ? "card destaque" : "card"}>
      {destaque ? <p className="estrela">⭐ Projeto em destaque</p> : null}

      <h3>{titulo}</h3>
      <p>{descricao}</p>
      <p>
        <strong>Responsável:</strong> {responsavel}
      </p>

      <StatusBadge status={status} />

      <div className="tags">
        {tecnologias.map((tec) => (
          <TecnologiaTag key={tec} nome={tec} />
        ))}
      </div>
    </article>
  );
}

export default ProjetoCard;
