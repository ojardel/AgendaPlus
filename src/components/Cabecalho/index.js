import styled from 'styled-components'
import Logo from '../Logo'
import ItensMenu from '../ItensMenu'
import IconesMenu from '../IconesMenu'
import Rodape from '../../components/Rodape'
import './estilo.css'

const LinhaHorizontal  = styled.hr`

border: none;
    height: 3px; 
    background-color: #5244AD;
    width: 100%; 
`
function Cabecalho(){
    return(
        <div>
        <header className="app-header">
        <Logo></Logo>
        <nav className='menu-nav' >
            <LinhaHorizontal />
            <ItensMenu></ItensMenu>
        </nav>
        
      </header>
      <IconesMenu></IconesMenu>
      <Rodape></Rodape>
      </div>
    )

}

export default Cabecalho