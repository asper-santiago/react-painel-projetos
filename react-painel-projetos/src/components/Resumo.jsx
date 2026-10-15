function Resumo({ total, concluidos, emDesenvolvimento }) {
  return (
    <div className="resumo">
      <div className="resumo-item">
        <h3>{total}</h3>
        <p>Total de projetos</p>
      </div>
      <div className="resumo-item">
        <h3>{concluidos}</h3>
        <p>Concluídos</p>
      </div>
      <div className="resumo-item">
        <h3>{emDesenvolvimento}</h3>
        <p>Em desenvolvimento</p>
      </div>
    </div>
  );
}

export default Resumo;
