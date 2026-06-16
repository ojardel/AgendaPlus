// Sobre.jsx

import "./estilo.css";
import Cabecalho from "../../components/Cabecalho";

function Sobre() {
  return (
    <div className="layout-pagina"> 
      <Cabecalho></Cabecalho>
      
      <main className="sobre">
        <h1>Sobre o Projeto</h1>

        <section className="card-sobre">
          <h2>Agenda de Contatos</h2>

          <p>
            Este projeto foi desenvolvido utilizando React com o objetivo
            de gerenciar contatos e compromissos de forma simples e organizada.
          </p>

          <h3>Funcionalidades</h3>
          <ul>
            <li>Cadastro de contatos com persistência em localStorage</li>
            <li>Remoção de contatos</li>
            <li>Pesquisa de contatos em tempo real</li>
            <li>Cadastro de compromissos</li>
            <li>Exclusão de compromissos</li>
            <li>Calendário navegável por mês na Agenda</li>
            <li>Visualização de compromissos salvos na página Home</li>
            <li>Telas de Perfil e Configurações</li>
          </ul>

          <h3>Tecnologias Utilizadas</h3>
          <ul>
            <li>React</li>
            <li>JavaScript</li>
            <li>HTML5</li>
            <li>CSS3</li>
          </ul>

          <h3>Desenvolvedores</h3>
          <p>Jardel,
          Edilson,
          Pedro,
          Gustavo</p>

          <h3>Versão</h3>
          <p>1.0.0</p>
        </section>
      </main>
    </div>
  );
}

export default Sobre;
