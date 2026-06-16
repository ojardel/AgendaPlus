import { Link } from "react-router-dom";
import "./estilo.css";



function ItensMenu() {
  return (
    <ul className="menu">

      <li className="item-menu">
        <Link to="/compromissos">Compromissos</Link>
      </li>
      <li className="item-menu">
        <Link to="/agenda">Agenda</Link>
      </li>

      <li className="item-menu">
        <Link to="/contatos">Contatos</Link>
      </li>

      <li className="item-menu">
        <Link to="/sobre">Sobre</Link>
      </li>
    </ul>
  );
}

export default ItensMenu;