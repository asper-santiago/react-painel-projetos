import { useState } from "react";
import "./App.css";

function Contador() {
  const [contador, setContador] = useState(0);

  function aumentar() {
    setContador((valorAnterior) => valorAnterior + 1);
  }

  function diminuir() {
    setContador((valorAnterior) => valorAnterior - 1);
  }

  return (
    <div>
      <p>Valor atual: {contador}</p>
      <button onClick={aumentar}>Aumentar</button>
      <button onClick={diminuir}>Voltar um</button>
    </div>
  );
}

function Aviso() {
  const [visivel, setVisivel] = useState(false);

  return (
    <div>
      <button onClick={() => setVisivel(!visivel)}>Alternar aviso</button>
      {visivel && <p>O aviso está visível.</p>}
    </div>
  );
}

function Saudacao() {
  const [nome, setNome] = useState("");

  return (
    <div>
      <input
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Digite seu nome"
      />
      <p>Olá, {nome || "visitante"}!</p>
    </div>
  );
}

function CartaoBoasVindas() {
  const [nome, setNome] = useState("");
  const [mostrarSaudacao, setMostrarSaudacao] = useState(true);

  return (
    <div>
      <input
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Digite seu nome"
      />
      <button onClick={() => setMostrarSaudacao(!mostrarSaudacao)}>
        Mostrar / esconder
      </button>

      {mostrarSaudacao && <p>Olá, {nome || "visitante"}!</p>}
    </div>
  );
}

function ContadorMeta() {
  const [contador, setContador] = useState(0);

  function aumentar() {
    setContador((valorAnterior) => {
      if (valorAnterior === 10) {
        return valorAnterior;
      }
      return valorAnterior + 1;
    });
  }

  function zerar() {
    setContador(0);
  }

  return (
    <div>
      <p>Valor atual: {contador}</p>
      <button onClick={aumentar}>Aumentar</button>
      <button onClick={zerar}>Zerar</button>
      {contador === 10 && <p>Meta atingida</p>}
    </div>
  );
}

function App() {
  return (
    <div className="app">
      <h1>Atividade useState</h1>

      <h2>Missão 1 - Contador</h2>
      <Contador />

      <h2>Missão 2 - Aviso</h2>
      <Aviso />

      <h2>Missão 3 - Saudação</h2>
      <Saudacao />

      <h2>Desafio final - Cartão de boas-vindas</h2>
      <CartaoBoasVindas />

      <h2>Desafio extra - Contador com meta</h2>
      <ContadorMeta />
    </div>
  );
}

export default App;
