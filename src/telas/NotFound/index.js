import styled from 'styled-components'
import Cabecalho from '../../components/Cabecalho'
import ImgError404 from '../../images/error404.png'

const Error404 = styled.div `
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100vh;
  text-align: center;
`
const Error404Texto = styled.p `
  font-size:2em;
`

const ImgError = styled.img`
  max-width: 3.125em;
  max-height: 3.125em;
`
function NotFound() {
  return (
    <div>
      <Cabecalho/>
      <Error404>
        <h1>
          <ImgError src={ImgError404} alt="Error 404"/>
        </h1>
        <Error404Texto>Página não encontrada.</Error404Texto>
      </Error404>
    </div>
  )
}

export default NotFound

//*/<a href="https://www.flaticon.com/free-icons/error404" title="error404 icons">Error404 icons created by kerismaker - Flaticon</a>/*