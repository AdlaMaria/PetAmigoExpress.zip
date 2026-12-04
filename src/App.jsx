// Arquivo principal da aplicação PetAmigo Express
// Antes de rodar, instale o Bootstrap no terminal:  npm install bootstrap

// 1) Importação do CSS e do JS do Bootstrap (o JS faz o menu do celular funcionar)
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

// 2) Importação dos componentes
import Cabecalho from "./componentes/Cabecalho";
import CartaoPerfil from "./componentes/CartaoPerfil";
import Rodape from "./componentes/Rodape";

// 3) Dados dos pets (troque as fotos por imagens suas, se quiser)
const pets = [
  {
    id: 1,
    nome: "Thor",
    raca: "Vira-lata caramelo",
    idade: "2 anos",
    descricao: "Brincalhão e muito carinhoso. Adora correr no quintal e se dá bem com crianças.",
    foto: "https://placedog.net/500/350?id=12",
  },
  {
    id: 2,
    nome: "Mia",
    raca: "Siamês",
    idade: "1 ano",
    descricao: "Tranquila e curiosa. Gosta de colo, janelas ensolaradas e de ronronar.",
    foto: "https://loremflickr.com/500/350/cat?lock=1",
  },
  {
    id: 3,
    nome: "Bob",
    raca: "Labrador",
    idade: "4 anos",
    descricao: "Dócil e obediente. Já é vacinado e castrado, pronto para um novo lar.",
    foto: "https://placedog.net/500/350?id=25",
  },
  {
    id: 4,
    nome: "Luna",
    raca: "Persa",
    idade: "3 anos",
    descricao: "Calma e elegante. Prefere ambientes silenciosos e adora ser escovada.",
    foto: "https://loremflickr.com/500/350/cat?lock=7",
  },
  {
    id: 5,
    nome: "Fred",
    raca: "Beagle",
    idade: "6 meses",
    descricao: "Filhote cheio de energia e curiosidade. Precisa de passeios diários.",
    foto: "https://placedog.net/500/350?id=40",
  },
  {
    id: 6,
    nome: "Nina",
    raca: "SRD (gata)",
    idade: "2 anos",
    descricao: "Independente, mas muito afetuosa com quem ganha sua confiança.",
    foto: "https://loremflickr.com/500/350/cat?lock=15",
  },
];

function App() {
  return (
    <>
      <Cabecalho />

      <main className="container" id="inicio">
        {/* Apresentação */}
        <section className="text-center py-5">
          <h1 className="display-5 fw-bold">Encontre seu novo melhor amigo</h1>
          <p className="lead text-muted">
            Conheça pets que esperam por um lar cheio de carinho.
          </p>
        </section>

        {/* Grade de pets: 1 coluna no celular, 2 no tablet, 3 no computador */}
        <section id="pets">
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {pets.map((pet) => (
              <div className="col" key={pet.id}>
                <CartaoPerfil
                  foto={pet.foto}
                  nome={pet.nome}
                  raca={pet.raca}
                  idade={pet.idade}
                  descricao={pet.descricao}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Âncora para o link "Dicas" do cabeçalho */}
        <section id="dicas" className="text-center py-5">
          <h2 className="h4 fw-bold">Dicas de cuidados</h2>
          <p className="text-muted mb-0">Em breve: vacinas, alimentação e adaptação do pet em casa.</p>
        </section>
      </main>

      <Rodape />
    </>
  );
}

export default App;
