// Importa o hook useState para controlar os estados dos toggles
import { useState } from 'react';

// Importa o cabeçalho lateral que aparece em todas as telas
import Cabecalho from '../../components/Cabecalho';

// Importa o arquivo de estilos CSS da tela de configurações
import './estilo.css';

function Configuracoes() {
  // ===== ESTADOS DOS TOGGLES =====
  // Cada useState cria uma variável de estado e sua função de atualização
  // true = ativado, false = desativado

  // Controla se as notificações de compromissos estão ligadas
  const [notificacoes, setNotificacoes] = useState(true);

  // Controla se o modo escuro (dark mode) está ativado
  const [modoEscuro, setModoEscuro] = useState(false);

  // Controla se o som de alertas está ativado
  const [somAlertas, setSomAlertas] = useState(true);

  return (
    <div className="layout-pagina">
      {/* Componente de cabeçalho/menu lateral */}
      <Cabecalho />

      <main className="configuracoes">
        <h1>Configurações</h1>

        {/* Cartão de configurações de notificações */}
        <section className="card-config">
          <h2>Preferências</h2>

          {/* ===== TOGGLE DE NOTIFICAÇÕES ===== */}
          <div className="config-item">
            <div className="config-info">
              <strong>Notificações de compromissos</strong>
              {/* Exibe o status atual com base no valor do estado */}
              <p>{notificacoes ? 'Ativadas' : 'Desativadas'}</p>
            </div>
            {/* O botão alterna o valor: se era true vira false, e vice-versa */}
            <button
              className={`toggle ${notificacoes ? 'ativo' : ''}`}
              onClick={() => setNotificacoes(!notificacoes)}
            >
              {notificacoes ? 'Desativar' : 'Ativar'}
            </button>
          </div>

          {/* ===== TOGGLE DE MODO ESCURO ===== */}
          <div className="config-item">
            <div className="config-info">
              <strong>Modo escuro</strong>
              <p>{modoEscuro ? 'Ativado' : 'Desativado'}</p>
            </div>
            {/* onClick usa o operador ! para inverter o valor booleano */}
            <button
              className={`toggle ${modoEscuro ? 'ativo' : ''}`}
              onClick={() => setModoEscuro(!modoEscuro)}
            >
              {modoEscuro ? 'Desativar' : 'Ativar'}
            </button>
          </div>

          {/* ===== TOGGLE DE SOM DE ALERTAS ===== */}
          <div className="config-item">
            <div className="config-info">
              <strong>Som de alertas</strong>
              <p>{somAlertas ? 'Ativado' : 'Desativado'}</p>
            </div>
            <button
              className={`toggle ${somAlertas ? 'ativo' : ''}`}
              onClick={() => setSomAlertas(!somAlertas)}
            >
              {somAlertas ? 'Desativar' : 'Ativar'}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Configuracoes;
