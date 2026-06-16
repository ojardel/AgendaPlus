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

// Cria um elemento <select> estilizado (lista suspensa / dropdown)
const SelectEstilizado = styled.select`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  font-size: 0.95rem;
  background: #ffffff;
  cursor: pointer;
  outline: none;

  /* Muda a borda para azul quando o campo está em foco (selecionado) */
  &:focus {
    border-color: #4f46e5;
  }
`;

// Componente SelectFormulario: renderiza um campo de seleção (dropdown) completo
// Props recebidas:
//   - label: texto exibido acima do select (ex: "Prioridade")
//   - name: identificador do campo (usado pelo handleChange no pai)
//   - value: valor atualmente selecionado, controlado pelo estado do pai
//   - onChange: função chamada quando o usuário muda a opção
//   - opcoes: array de objetos com { value, label } para cada opção do dropdown
//   - textoVazio: texto da opção padrão "selecione" (opcional)
function SelectFormulario({ label, name, value, onChange, opcoes, textoVazio }) {
  return (
    // O LabelEstilizado envolve o texto e o select
    <LabelEstilizado>
      {/* Texto que aparece acima do dropdown */}
      {label}

      <SelectEstilizado
        name={name}
        value={value}
        onChange={onChange}
      >
        {/* Se textoVazio for passado, mostra uma opção desabilitada no topo */}
        {textoVazio && (
          <option value="">{textoVazio}</option>
        )}

        {/* Percorre o array de opcoes e cria um <option> para cada item */}
        {/* O .map() transforma cada objeto em um elemento JSX */}
        {opcoes.map((opcao) => (
          <option key={opcao.value} value={opcao.value}>
            {opcao.label}
          </option>
        ))}
      </SelectEstilizado>
    </LabelEstilizado>
  );
}

// Exporta o componente para uso em outras telas
export default SelectFormulario;
