// Importa o styled-components para criar o componente com estilo dinâmico
import styled from 'styled-components';

// Função auxiliar que retorna a cor de fundo com base na prioridade
// Recebe a string da prioridade e retorna um código de cor CSS
function getCorFundo(prioridade) {
  if (prioridade === 'alta') return '#fee2e2';   // Vermelho claro
  if (prioridade === 'media') return '#fef3c7';  // Amarelo claro
  return '#dcfce7';                               // Verde claro (baixa)
}

// Função auxiliar que retorna a cor do texto com base na prioridade
function getCorTexto(prioridade) {
  if (prioridade === 'alta') return '#991b1b';   // Vermelho escuro
  if (prioridade === 'media') return '#92400e';  // Laranja escuro
  return '#166534';                               // Verde escuro (baixa)
}

//Função para aparecer a escrita correta das prioridades.
function getTextoPrioridade(prioridade) {
  if (prioridade === 'alta') return 'Alta';
  if (prioridade === 'media') return 'Média';
  return 'Baixa';
}

// Cria o elemento span estilizado com styled-components
// As cores são calculadas dinamicamente usando as props passadas ao componente
const Span = styled.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px; /* Bordas arredondadas (formato pílula) */
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: capitalize; /* Coloca a primeira letra maiúscula */

  /* As cores são definidas chamando as funções auxiliares com o valor da prop */
  background-color: ${(props) => getCorFundo(props.prioridade)};
  color: ${(props) => getCorTexto(props.prioridade)};
`;

// Componente BadgePrioridade: exibe uma etiqueta colorida com o nível de prioridade
// Props recebidas:
//   - prioridade: string com o valor ('baixa', 'media' ou 'alta')
function BadgePrioridade({ prioridade }) {
  return (
    // Passa a prop 'prioridade' para o Span estilizado usar nas cores
    <Span prioridade={prioridade}>
      {/* Exibe o texto da prioridade dentro do badge */}
      {getTextoPrioridade(prioridade)}
    </Span>
  );
}

// Exporta o componente para uso em outras telas
export default BadgePrioridade;
