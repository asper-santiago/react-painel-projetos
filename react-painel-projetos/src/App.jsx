import Cabecalho from "./components/Cabecalho";
import Secao from "./components/Secao";
import Resumo from "./components/Resumo";
import ProjetoCard from "./components/ProjetoCard";
import "./App.css";

const projetos = [
  {
    id: 1,
    titulo: "Sistema de Estoque",
    descricao: "Controle de produtos e movimentações.",
    responsavel: "Ana",
    status: "Concluído",
    tecnologias: ["React", "Node.js", "PostgreSQL"],
    destaque: true,
  },
  {
    id: 2,
    titulo: "App de Receitas",
    descricao: "Lista de receitas com filtro por ingrediente.",
    responsavel: "Bruno",
    status: "Em desenvolvimento",
    tecnologias: ["React", "CSS"],
    destaque: false,
  },
  {
    id: 3,
    titulo: "Portal de Notícias",
    descricao: "Site de notícias da escola.",
    responsavel: "Carla",
    status: "Concluído",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    destaque: false,
  },
  {
    id: 4,
    titulo: "Agenda de Estudos",
    descricao: "Organizador de tarefas e provas.",
    responsavel: "Diego",
    status: "Planejamento",
    tecnologias: ["React", "Firebase"],
    destaque: false,
  },
  {
    id: 5,
    titulo: "API de Biblioteca",
    descricao: "API para empréstimo e devolução de livros.",
    responsavel: "Elisa",
    status: "Em desenvolvimento",
    tecnologias: ["Node.js", "Express", "MongoDB"],
    destaque: true,
  },
  {
    id: 6,
    titulo: "Dashboard Financeiro",
    descricao: "Painel com receitas e despesas.",
    responsavel: "Felipe",
    status: "Planejamento",
    tecnologias: ["React", "Chart.js"],
    destaque: false,
  },
];

function App() {
  const total = projetos.length;
  const concluidos = projetos.filter((p) => p.status === "Concluído").length;
  const emDesenvolvimento = projetos.filter((p) => p.status === "Em desenvolvimento").length;

  return (
    <div className="app">
      <Cabecalho
        titulo="Projetos da Turma"
        subtitulo="Projetos feitos durante o curso"
      />

      <Secao titulo="Resumo do painel">
        <Resumo
          total={total}
          concluidos={concluidos}
          emDesenvolvimento={emDesenvolvimento}
        />
      </Secao>

      <Secao titulo="Projetos">
        <div className="lista">
          {projetos.map((projeto) => (
            <ProjetoCard
              key={projeto.id}
              titulo={projeto.titulo}
              descricao={projeto.descricao}
              responsavel={projeto.responsavel}
              status={projeto.status}
              tecnologias={projeto.tecnologias}
              destaque={projeto.destaque}
            />
          ))}
        </div>
      </Secao>
    </div>
  );
}

export default App;
