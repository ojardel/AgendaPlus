import styled from 'styled-components';

import {contatos} from './dadosContatos'




const ImgAvatar = styled.img`
    width: 50px; 
    height: 50px; 
    object-fit: cover; 
`

function PesquisarContatos(){
    return(
        <div>
            {contatos.map(
                contato => (
                    <div>
                        <p>{contato.nome} - {contato.telefone}</p>
                        <ImgAvatar src={contato.avatar} alt={contato.nome} />
                    </div>
                )
           )}</div>
    )
}

export default PesquisarContatos