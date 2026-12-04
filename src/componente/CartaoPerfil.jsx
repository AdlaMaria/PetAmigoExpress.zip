// Componente CartaoPerfil: card de um pet disponível para adoção
// Recebe os dados por "props" e, ao clicar em "Quero Adotar!", mostra um alerta do Bootstrap

import { useState } from "react";

function CartaoPerfil({ foto, nome, raca, idade, descricao }) {
  // Estado que controla se o alerta está visível
  const [mostrarAlerta, setMostrarAlerta] = useState(false);

  return (
    <div className="card h-100 shadow-sm border-0">
      {/* Foto do pet */}
      <img
        src={foto}
        className="card-img-top"
        alt={`Foto de ${nome}`}
        style={{ height: "230px", objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{nome}</h5>

        {/* Badges com raça e idade */}
        <div className="mb-2">
          <span className="badge text-bg-warning me-2">{raca}</span>
          <span className="badge text-bg-secondary">{idade}</span>
        </div>

        <p className="card-text text-muted">{descricao}</p>

        {/* Alerta estilizado (aparece após o clique e pode ser fechado) */}
        {mostrarAlerta && (
          <div className="alert alert-success alert-dismissible fade show py-2" role="alert">
            <small>
              Que ótimo! Entraremos em contato para a adoção de <strong>{nome}</strong>.
            </small>
            <button
              type="button"
              className="btn-close"
              aria-label="Fechar"
              onClick={() => setMostrarAlerta(false)}
            ></button>
          </div>
        )}

        {/* mt-auto empurra o botão para o final do card */}
        <button
          type="button"
          className="btn btn-dark w-100 mt-auto"
          onClick={() => setMostrarAlerta(true)}
        >
          Quero Adotar!
        </button>
      </div>
    </div>
  );
}

export default CartaoPerfil;
