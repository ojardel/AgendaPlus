import { Link } from "react-router-dom";
import logo from '../../images/agenda256.png'
import './estilo.css'

function Logo(){
    return(
        <div className="app-logo">
            <Link to="/"><img className="logo" src={logo} alt="Figura do logotipo do site"/></Link>
            <Link to="/"><strong>Agenda+</strong></Link>
        </div>
    )
}

export default Logo;