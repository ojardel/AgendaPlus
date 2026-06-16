// Importa o styled-components para criar estilos CSS dentro do JavaScript
import styled from 'styled-components';

// Cria um elemento <label> estilizado que envolve o campo
// O label serve para identificar o campo visualmente para o usuário
const LabelEstilizado = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #374151;
`;

// Cria um elemento <input> estilizado para o campo de texto/data/hora
const InputEstilizado = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  font-size: 0.95rem;
  outline: none;

  /* Muda a borda para azul quando o campo está em foco (selecionado) */
  &:focus {
    border-color: #4f46e5;
  }
`;

// Componente CampoFormulario: recebe props e renderiza um campo de formulário completo
// Props recebidas:
//   - label: o texto que aparece acima do campo (ex: "Título")
//   - name: o identificador do campo (usado pelo handleChange no pai)
//   - type: o tipo do input (text, date, time, etc.)
//   - value: o valor atual controlado pelo estado do componente pai
//   - onChange: a função que atualiza o estado quando o usuário digita
//   - placeholder: texto de dica dentro do campo (opcional)
function CampoFormulario({ label, name, type, value, onChange, placeholder }) {
  return (
    // O LabelEstilizado envolve tudo, conectando o texto ao input
    <LabelEstilizado>
      {/* Exibe o texto da label acima do campo */}
      {label}

      {/* O InputEstilizado é o campo em si */}
      {/* Todas as props são repassadas diretamente para o input */}
      <InputEstilizado
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </LabelEstilizado>
  );
}

// Exporta o componente para que outras telas possam importá-lo
export default CampoFormulario;
