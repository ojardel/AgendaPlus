// Importa o styled-components para criar estilos CSS dentro do JavaScript
import styled from 'styled-components';

// Cria um elemento <label> estilizado que envolve o campo
const LabelEstilizado = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #374151;
`;

// Cria um elemento <textarea> estilizado para campos de texto longo
// Diferente do input, o textarea permite múltiplas linhas
const TextAreaEstilizado = styled.textarea`
  width: 100%;
  min-height: 100px;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  font-size: 0.95rem;
  resize: vertical; /* Permite redimensionar apenas verticalmente */
  outline: none;
  font-family: inherit; /* Usa a mesma fonte do restante da página */

  /* Muda a borda para azul quando o campo está em foco */
  &:focus {
    border-color: #4f46e5;
  }
`;

// Componente TextAreaFormulario: campo de texto de múltiplas linhas
// Props recebidas:
//   - label: texto exibido acima do campo (ex: "Descrição")
//   - name: identificador do campo (usado pelo handleChange no pai)
//   - value: valor atual controlado pelo estado do pai
//   - onChange: função chamada quando o usuário digita
//   - placeholder: texto de dica dentro do campo (opcional)
function TextAreaFormulario({ label, name, value, onChange, placeholder }) {
  return (
    // O LabelEstilizado conecta visualmente o texto ao campo
    <LabelEstilizado>
      {/* Texto exibido acima da área de texto */}
      {label}

      {/* O TextAreaEstilizado é a área de digitação em si */}
      <TextAreaEstilizado
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </LabelEstilizado>
  );
}

// Exporta o componente para uso em outras telas
export default TextAreaFormulario;
