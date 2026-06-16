// Importa o hook useState para controlar o modo de edição do perfil
import { useState } from 'react';

// Importa o cabeçalho lateral
import Cabecalho from '../../components/Cabecalho';

// Importa os estilos CSS da tela
import './estilo.css';

function Perfil() {
  // ===== ESTADO DOS DADOS DO PERFIL =====
  // Objeto com as informações do usuário, armazenado no estado
  const [perfil, setPerfil] = useState({
    nome: 'Usuário de Exemplo',
    email: 'usuario@example.com',
    telefone: '(44) 99999-9999',
  });

  // Controla se o formulário de edição está visível ou não
  // false = modo visualização, true = modo edição
  const [editando, setEditando] = useState(false);

  // Estado temporário usado enquanto o usuário edita os campos
  // Começa com os mesmos dados do perfil atual
  const [rascunho, setRascunho] = useState(perfil);

  // handleChange: atualiza o rascunho quando o usuário digita nos campos
  // Usa spread operator (...rascunho) para manter os outros campos intactos
  const handleChange = (e) => {
    const { name, value } = e.target;
    setRascunho((atual) => ({ ...atual, [name]: value }));
  };

  // handleSalvar: copia o rascunho para o perfil oficial e fecha o modo edição
  const handleSalvar = () => {
    setPerfil(rascunho);    // Atualiza os dados exibidos com o que foi digitado
    setEditando(false);      // Fecha o formulário de edição
  };

  // handleCancelar: descarta as alterações e volta a exibir os dados originais
  const handleCancelar = () => {
    setRascunho(perfil);   // Reseta o rascunho para os dados atuais do perfil
    setEditando(false);     // Fecha o formulário de edição
  };

  return (
    <div className="layout-pagina">
      {/* Componente de cabeçalho/menu lateral */}
      <Cabecalho />

      <main className="perfil">
        <h1>Perfil</h1>

        <section className="card-perfil">

          {/* ===== MODO VISUALIZAÇÃO ===== */}
          {/* Exibe os dados do perfil quando editando === false */}
          {!editando && (
            <div className="perfil-info">
              <p><strong>Nome:</strong> {perfil.nome}</p>
              <p><strong>Email:</strong> {perfil.email}</p>
              <p><strong>Telefone:</strong> {perfil.telefone}</p>

              {/* Botão que ativa o modo de edição */}
              <button
                className="btn-editar"
                onClick={() => setEditando(true)}
              >
                Editar perfil
              </button>
            </div>
          )}

          {/* ===== MODO EDIÇÃO ===== */}
          {/* Exibe o formulário de edição quando editando === true */}
          {editando && (
            <div className="perfil-form">
              <label>
                Nome
                {/* O campo é controlado pelo estado 'rascunho' */}
                <input
                  name="nome"
                  type="text"
                  value={rascunho.nome}
                  onChange={handleChange}
                />
              </label>

              <label>
                Email
                <input
                  name="email"
                  type="email"
                  value={rascunho.email}
                  onChange={handleChange}
                />
              </label>

              <label>
                Telefone
                <input
                  name="telefone"
                  type="text"
                  value={rascunho.telefone}
                  onChange={handleChange}
                />
              </label>

              {/* Botões de salvar e cancelar as alterações */}
              <div className="perfil-acoes">
                <button className="btn-salvar" onClick={handleSalvar}>
                  Salvar
                </button>
                <button className="btn-cancelar" onClick={handleCancelar}>
                  Cancelar
                </button>
              </div>
            </div>
          )}

        </section>
      </main>
    </div>
  );
}

export default Perfil;
