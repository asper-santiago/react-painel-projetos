import { useState, useEffect } from "react";

// Componente principal da nossa Pokédex
export default function App() {
  // --- MISSÃO 2: estados (a "memória" do componente) ---
  const [busca, setBusca] = useState("pikachu"); // o que está escrito no input
  const [nome, setNome] = useState("pikachu");   // o nome que realmente buscamos
  const [pokemon, setPokemon] = useState(null);  // os dados que vêm da API

  // --- MISSÃO 5: estados de carregando e erro ---
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  // --- MISSÃO 3: useEffect busca os dados na PokéAPI ---
  // Ele roda sempre que o valor de [nome] mudar.
  useEffect(() => {
    async function buscarPokemon() {
      setCarregando(true); // começou a buscar
      setErro("");         // limpa erro antigo
      try {
        const resposta = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase()}`
        );
        if (!resposta.ok) {
          throw new Error("Pokémon não encontrado!");
        }
        const dados = await resposta.json();
        setPokemon(dados);
      } catch (e) {
        setPokemon(null);
        setErro(e.message);
      } finally {
        setCarregando(false); // terminou (deu certo ou errado)
      }
    }

    buscarPokemon();
  }, [nome]); // <- lista de dependências

  // --- MISSÃO 2: o que acontece ao clicar em Buscar ---
  function aoBuscar() {
    if (busca.trim() !== "") {
      setNome(busca.trim());
    }
  }

  // --- MISSÃO 1: a tela (JSX) ---
  return (
    <div style={{ maxWidth: 360, margin: "40px auto", fontFamily: "sans-serif", textAlign: "center" }}>
      <h1>Minha Pokédex</h1>

      <input
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        placeholder="Digite o nome ou número"
      />
      <button onClick={aoBuscar}>Buscar</button>

      {/* MISSÃO 5: mensagens de estado */}
      {carregando && <p>Carregando...</p>}
      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {/* MISSÃO 4: mostrar as informações do Pokémon */}
      {pokemon && !carregando && (
        <div style={{ border: "1px solid #ccc", borderRadius: 12, padding: 16, marginTop: 16 }}>
          <h2 style={{ textTransform: "capitalize" }}>
            #{pokemon.id} {pokemon.name}
          </h2>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} width="150" />
          <p>Altura: {pokemon.height / 10} m</p>
          <p>Peso: {pokemon.weight / 10} kg</p>
          <p>Tipos: {pokemon.types.map((t) => t.type.name).join(", ")}</p>
        </div>
      )}
    </div>
  );
}
