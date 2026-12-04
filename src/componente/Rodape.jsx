// Componente Rodape: links rápidos, redes sociais e direitos autorais

function Rodape() {
  const anoAtual = new Date().getFullYear(); // direitos autorais sempre atualizados

  return (
    <footer id="contato" className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row g-4">
          {/* Sobre */}
          <div className="col-md-4">
            <h5 className="fw-bold">🐾 PetAmigo <span className="text-warning">Express</span></h5>
            <p className="text-secondary mb-0">
              Conectamos pets que precisam de um lar a famílias que têm amor de sobra.
            </p>
          </div>

          {/* Links rápidos */}
          <div className="col-6 col-md-4">
            <h6 className="fw-semibold">Links rápidos</h6>
            <ul className="list-unstyled mb-0">
              <li><a href="#inicio" className="link-secondary text-decoration-none">Início</a></li>
              <li><a href="#pets" className="link-secondary text-decoration-none">Nossos Pets</a></li>
              <li><a href="#dicas" className="link-secondary text-decoration-none">Dicas</a></li>
            </ul>
          </div>

          {/* Redes sociais */}
          <div className="col-6 col-md-4">
            <h6 className="fw-semibold">Siga a gente</h6>
            <a href="#" className="link-warning text-decoration-none d-block">Instagram</a>
            <a href="#" className="link-warning text-decoration-none d-block">Facebook</a>
            <a href="#" className="link-warning text-decoration-none d-block">WhatsApp</a>
          </div>
        </div>

        <hr className="border-secondary mt-4" />
        <p className="text-center text-secondary small mb-0">
          © {anoAtual} PetAmigo Express. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Rodape;
