import { useState, useEffect } from 'react';
import styled from 'styled-components';
import Cabecalho from '../../components/Cabecalho';
import Pesquisa from '../../components/Pesquisa';
import { contatos as contatosLista } from '../../components/PesquisarContatos/dadosContatos';

const PageContainer = styled.main`
  flex: 1;
  padding: 32px 28px;
  background: #f3f4f6;
`;

const DivModal = styled.div`
  position: relative;
  max-width: 1040px;
  margin: 32px auto;
  padding: 28px;
  background: #ffffff;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
  border-radius: 18px;
`;

const LinhaHorizontal = styled.hr`
  border: none;
  height: 1px;
  background-color: #e2e8f0;
  width: 100%;
  margin: 20px 0;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;

  th,
  td {
    padding: 12px 10px;
    border-bottom: 1px solid #e2e8f0;
  }

  th {
    background: #f8fafc;
    font-weight: 700;
  }

  tbody tr:hover {
    background: #f8fafc;
  }

  img {
    border-radius: 50%;
  }
`;

function Contatos() {
  const [filtro, setFiltro] = useState('');

  const [contatos, setContatos] = useState(() => {
    try {
      const saved = localStorage.getItem('agenda-contatos');
      return saved ? JSON.parse(saved) : contatosLista;
    } catch (e) {
      return contatosLista;
    }
  });

  useEffect(() => {
    localStorage.setItem('agenda-contatos', JSON.stringify(contatos));
  }, [contatos]);

  const contatosFiltrados = contatos.filter((contato) => {
    const termo = filtro.toLowerCase();
    return (
      contato.nome.toLowerCase().includes(termo) ||
      contato.email.toLowerCase().includes(termo) ||
      contato.telefone.includes(termo) ||
      contato.categoria.toLowerCase().includes(termo)
    );
  });

  // Form state for adding contacts
  const [novo, setNovo] = useState({ nome: '', telefone: '', email: '', categoria: '' });

  const handleNovoChange = (e) => {
    const { name, value } = e.target;
    setNovo((s) => ({ ...s, [name]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!novo.nome) return;
    const novoContato = {
      ...novo,
      id: Date.now(),
      avatar: 'https://via.placeholder.com/44',
    };
    setContatos((c) => [novoContato, ...c]);
    setNovo({ nome: '', telefone: '', email: '', categoria: '' });
  };

  const handleRemove = (id) => {
    if (!window.confirm('Remover este contato?')) return;
    setContatos((c) => c.filter((item) => item.id !== id));
  };

  return (
    <div className="layout-pagina">
      <Cabecalho />
      <PageContainer>
        <h1>Contatos</h1>
        <DivModal>
          <Pesquisa placeholder="Pesquisar contatos..." onSearch={setFiltro} />
          <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
            <input name="nome" placeholder="Nome" value={novo.nome} onChange={handleNovoChange} />
            <input name="telefone" placeholder="Telefone" value={novo.telefone} onChange={handleNovoChange} />
            <input name="email" placeholder="Email" value={novo.email} onChange={handleNovoChange} />
            <input name="categoria" placeholder="Categoria" value={novo.categoria} onChange={handleNovoChange} />
            <button type="submit">Adicionar</button>
          </form>
          <LinhaHorizontal />
          <Table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Avatar</th>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Email</th>
                <th>Categoria</th>
              </tr>
            </thead>
            <tbody>
              {contatosFiltrados.map((contato) => (
                <tr key={contato.id}>
                  <td>{contato.id}</td>
                  <td>
                    <img
                      src={contato.avatar || 'https://via.placeholder.com/44'}
                      alt={contato.nome}
                      width="44"
                      height="44"
                    />
                  </td>
                  <td>{contato.nome}</td>
                  <td>{contato.telefone}</td>
                  <td>{contato.email}</td>
                  <td>{contato.categoria}</td>
                  <td>
                    <button onClick={() => handleRemove(contato.id)}>Remover</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </DivModal>
      </PageContainer>
    </div>
  );
}

export default Contatos