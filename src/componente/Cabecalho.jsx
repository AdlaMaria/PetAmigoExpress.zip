// Componente Cabecalho: barra de navegação do PetAmigo Express
// Usa as classes de navbar do Bootstrap (responsiva: vira menu "hambúrguer" no celular)

function Cabecalho() {
  // Lista de links para não repetir código no JSX
  const links = [
    { texto: "Início", href: "#inicio" },
    { texto: "Nossos Pets", href: "#pets" },
    { texto: "Dicas", href: "#dicas" },
    { texto: "Contato", href: "#contato" },
  ];

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
        <div className="container">
          {/* Logotipo */}
          <a className="navbar-brand fw-bold d-flex align-items-center" href="#inicio">
            <span className="me-2 fs-3" role="img" aria-label="patinha">🐾</span>
            PetAmigo <span className="text-warning ms-1">Express</span>
          </a>

          {/* Botão que abre/fecha o menu em telas pequenas */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menuPrincipal"
            aria-controls="menuPrincipal"
            aria-expanded="false"
            aria-label="Abrir menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Links de navegação + botão de login */}
          <div className="collapse navbar-collapse" id="menuPrincipal">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
              {links.map((link) => (
                <li className="nav-item" key={link.texto}>
                  <a className="nav-link" href={link.href}>{link.texto}</a>
                </li>
              ))}
              <li className="nav-item ms-lg-3">
                <button type="button" className="btn btn-warning fw-semibold">
                  Entrar
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Cabecalho;
