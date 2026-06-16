import styled from 'styled-components';
import { useState } from 'react';
import Input from '../Input';

const Section = styled.section`
  margin: 20px auto;
  width: 100%;
  max-width: 720px;
  display: flex;
  justify-content: center;
`;

function Pesquisa({ placeholder = 'Pesquisar', onSearch }) {
  const [texto, setTexto] = useState('');

  const handleChange = (evento) => {
    const valor = evento.target.value;
    setTexto(valor);
    if (onSearch) {
      onSearch(valor);
    }
  };

  return (
    <Section>
      <Input
        placeholder={placeholder}
        value={texto}
        onChange={handleChange}
      />
    </Section>
  );
}

export default Pesquisa