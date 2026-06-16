import "./estilo.css";
import { Link } from "react-router-dom";

import user from "../../images/user.svg";
import settings from "../../images/settings.svg";

function IconesMenu() {
  return (
   
    <ul className="icones">
      <li className="icone-li">
        <Link to="/perfil">
          <img
            className="icone-menu"
            src={user}
            alt="Perfil"
          />
        </Link>
      </li>
      <li className="icone-li">
        <Link to="/configuracoes">
          <img
            className="icone-menu"
            src={settings}
            alt="Configurações"
          />
        </Link>
      </li>
    </ul>
  );
}

export default IconesMenu;