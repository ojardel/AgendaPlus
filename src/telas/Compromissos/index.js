// Importa hooks do React:
// - useEffect: executa código quando algo muda (aqui salva no localStorage)
// - useState: cria variáveis de estado que atualizam a tela automaticamente
import { useEffect, useState } from 'react';

// Importa o styled-components para criar componentes com estilos CSS
import styled from 'styled-components';

// Importa o componente de cabeçalho lateral que aparece em todas as telas
import Cabecalho from '../../components/Cabecalho';

// Importa a lista de contatos para popular o dropdown de "Contato"
import { contatos } from '../../components/PesquisarContatos/dadosContatos';

// ===== IMPORTAÇÃO DOS NOVOS COMPONENTES DO FORMULÁRIO =====
// Cada campo do formulário foi separado em seu próprio componente
// para facilitar a reutilização e deixar o código mais organizado

// Campo de texto simples (título, local)
import CampoFormulario from '../../components/CampoFormulario';

// Campo de seleção / dropdown (prioridade, contato)
import SelectFormulario from '../../components/SelectFormulario';

// Campo de texto com múltiplas linhas (descrição)
import TextAreaFormulario from '../../components/TextAreaFormulario';

// Componente BadgePrioridade: etiqueta colorida que exibe o nível de prioridade
import BadgePrioridade from '../../components/BadgePrioridade';

// Chave usada para salvar e recuperar os dados no localStorage do navegador
const STORAGE_KEY = 'agenda-compromissos';

// ===== ESTILOS COM STYLED-COMPONENTS =====
// Cada constante abaixo é um elemento HTML com CSS embutido

// Container principal da área de conteúdo (à direita do cabeçalho)
const Container = styled.main`
  flex: 1;
  padding: 32px 28px;
  background: #f3f4f6;
`;

// Wrapper centraliza e organiza os dois cartões (formulário + lista) verticalmente
const Wrapper = styled.div`
  max-width: 1000px;
  margin: 32px auto;
  display: grid;
  gap: 24px;
`;

// FormCard é o cartão branco que envolve o formulário de cadastro
// Usa display:grid para organizar os campos em coluna
const FormCard = styled.form`
  background: #ffffff;
  padding: 28px;
  border-radius: 18px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);
  display: grid;
  gap: 16px;
`;

// FieldsGrid organiza os campos em colunas automáticas
// auto-fit + minmax: cria quantas colunas couberem sem quebrar o layout
const FieldsGrid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
`;

// Botão de envio do formulário
const Button = styled.button`
  width: fit-content;
  padding: 10px 18px;
  border: none;
  border-radius: 10px;
  background: #4f46e5;
  color: #ffffff;
  cursor: pointer;
  font-size: 0.95rem;
  transition: background 0.2s ease;

  /* Escurece o fundo quando o mouse passa por cima */
  &:hover {
    background: #4338ca;
  }
`;

// ListCard é o cartão branco que exibe a lista de compromissos cadastrados
const ListCard = styled.section`
  background: #ffffff;
  padding: 28px;
  border-radius: 18px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);
`;

// AppointmentItem é a linha de cada compromisso na lista
const AppointmentItem = styled.div`
  border-bottom: 1px solid #e5e7eb;
  padding: 18px 0;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: flex-start;

  /* Remove a linha do último item para não ficar sobrando */
  &:last-child {
    border-bottom: none;
  }
`;

// Botão vermelho de excluir um compromisso da lista
const DeleteButton = styled.button`
  padding: 10px 16px;
  background: #ef4444;
  color: #ffffff;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  align-self: flex-start;

  &:hover {
    background: #dc2626;
  }
`;

const MensagemSucesso = styled.div`
  background: #dcfce7;
  color: #166534;
  padding: 12px;
  border-radius: 10px;
  font-weight: 600;
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: #e5e7eb;

  &:hover {
    background: #d1d5db;
  }
`;

const ProximoCompromissoCard = styled.div`
  background: #eef2ff;
  border-left: 5px solid #4f46e5;
  padding: 16px;
  border-radius: 10px;

  h3 {
    margin: 0 0 8px 0;
  }

  p {
    margin: 4px 0;
  }
`;

// ===== VALORES INICIAIS DO FORMULÁRIO =====
// Objeto com todos os campos vazios, usado para resetar o formulário após salvar
const initialValues = {
  titulo: '',
  data: '',
  hora: '',
  prioridade: 'media', // Valor padrão já selecionado no dropdown
  contato: '',
  local: '',
  descricao: '',
};

// ===== OPÇÕES DOS SELECTS =====
// Arrays com as opções que aparecem nos dropdowns de prioridade
// Cada item tem 'value' (valor interno) e 'label' (texto exibido)
const opcoesPrioridade = [
  { value: 'baixa', label: 'Baixa' },
  { value: 'media', label: 'Média' },
  { value: 'alta', label: 'Alta' },
];

// ===== COMPONENTE PRINCIPAL =====
function Compromissos() {
  // Estado do formulário: armazena o que o usuário está digitando em cada campo
  // setForm é a função que atualiza o estado
  const [form, setForm] = useState(initialValues);

  // Estado da lista de compromissos
  // Inicializa lendo do localStorage (dados que foram salvos antes)
  // Se não houver dados salvos, começa com array vazio []
  const [compromissos, setCompromissos] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [mensagemSucesso, setMensagemSucesso] = useState(false);
  const [filtroPrioridade, setFiltroPrioridade] = useState('todos');
  const [editandoId, setEditandoId] = useState(null);

  // useEffect: toda vez que 'compromissos' mudar, salva no localStorage
  // Isso garante que os dados persistem mesmo ao fechar o navegador
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(compromissos));
  }, [compromissos]);

  // handleChange: função chamada toda vez que o usuário altera um campo
  // Usa desestruturação para pegar 'name' e 'value' do evento
  // O spread operator (...current) mantém os outros campos inalterados
  const handleChange = (evento) => {
    const { name, value } = evento.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  // handleSubmit: chamada quando o usuário clica em "Salvar compromisso"
  // Valida os campos obrigatórios antes de salvar
  const handleSubmit = (evento) => {
    // Previne o comportamento padrão do formulário (recarregar a página)
    evento.preventDefault();

    // Verifica se os campos obrigatórios foram preenchidos
    if (!form.titulo || !form.data || !form.hora) {
      alert('Preencha os campos Título, Data e Hora.');
      return; // Sai da função sem salvar
    }

    // Verifica se existe um ID sendo editado.
    // Se existir, significa que o usuário clicou em "Editar"
    // e agora está salvando alterações de um compromisso já existente.
    if (editandoId) {

      // Percorre todos os compromissos cadastrados
      setCompromissos((current) =>
        current.map((item) =>

          // Quando encontrar o compromisso com o mesmo ID
          // substitui pelos novos dados do formulário
          item.id === editandoId
            ? {
                ...form,          // Novos dados digitados
                id: editandoId,   // Mantém o mesmo ID
              }

            // Os demais compromissos permanecem iguais
            : item
        )
      );

      // Sai do modo de edição
      // O formulário volta a funcionar como cadastro normal
      setEditandoId(null);

    } else {

      // Caso não esteja editando,
      // cria um novo compromisso normalmente
      const novoCompromisso = {
        ...form,

        // Gera um ID único usando o horário atual
        id: Date.now(),
      };

      // Adiciona o novo compromisso no início da lista
      setCompromissos((current) => [
        novoCompromisso,
        ...current,
      ]);
    }

    setMensagemSucesso(true);

    setTimeout(() => {
      setMensagemSucesso(false);
    }, 3000);

    setForm(initialValues);
  };
  // handleDelete: remove um compromisso da lista pelo seu ID
  // O .filter() retorna todos os itens EXCETO o que tem o id passado
  // Remove um compromisso
  const handleDelete = (id) => {
    const confirmar = window.confirm(
      'Tem certeza que deseja excluir este compromisso?'
    );

    if (!confirmar) {
      return;
    }

    setCompromissos((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  // Carrega os dados do compromisso no formulário para edição
  const handleEdit = (item) => {
    setForm({
      titulo: item.titulo,
      data: item.data,
      hora: item.hora,
      prioridade: item.prioridade,
      contato: item.contato,
      local: item.local,
      descricao: item.descricao,
    });

  setEditandoId(item.id);
};
  // Transforma o array de contatos para o formato esperado pelo SelectFormulario
  // Mapeia { id, nome } para { value, label }
  const opcoesContatos = contatos.map((contato) => ({
    value: contato.id,
    label: contato.nome,
  }));

  //Ordenar compromissos por ordem de data
  const compromissosOrdenados = [...compromissos]
  .filter((item) =>
    filtroPrioridade === 'todos'
      ? true
      : item.prioridade === filtroPrioridade
  )
  .sort(
    (a, b) =>
      new Date(`${a.data}T${a.hora}`) -
      new Date(`${b.data}T${b.hora}`)
);

  const agora = new Date();

  const proximoCompromisso = compromissosOrdenados.find(
    (item) => new Date(`${item.data}T${item.hora}`) >= agora

  );

  return (
    // div com classe layout-pagina: posiciona o cabeçalho ao lado do conteúdo
    <div className="layout-pagina">
      {/* Componente de cabeçalho/menu lateral */}
      <Cabecalho />

      <Container>
        <Wrapper>
          {proximoCompromisso && (
            <ProximoCompromissoCard>
              <h3>Próximo compromisso</h3>

              <p>
                <strong>{proximoCompromisso.titulo}</strong>
              </p>

              <p>
                {proximoCompromisso.data} às {proximoCompromisso.hora}
              </p>

              <p>
                Local: {proximoCompromisso.local || 'Não informado'}
              </p>
            </ProximoCompromissoCard>
          )}
          {/* ===== FORMULÁRIO DE CADASTRO ===== */}
          {/* onSubmit chama handleSubmit quando o usuário clica em salvar */}
          <FormCard onSubmit={handleSubmit}>
            <h1>Cadastrar Compromisso</h1>

            {/* FieldsGrid organiza os campos em colunas responsivas */}
            <FieldsGrid>
              {/* Componente CampoFormulario substitui o <label> + <input> manual */}
              {/* Recebe as props: label, name, type, value, onChange, placeholder */}

              <CampoFormulario
                label="Título"
                name="titulo"
                type="text"
                value={form.titulo}
                onChange={handleChange}
                placeholder="Digite o título"
              />

              <CampoFormulario
                label="Data"
                name="data"
                type="date"
                value={form.data}
                onChange={handleChange}
              />

              <CampoFormulario
                label="Hora"
                name="hora"
                type="time"
                value={form.hora}
                onChange={handleChange}
              />

              {/* SelectFormulario substitui o <label> + <select> manual */}
              {/* Recebe 'opcoes' como array para gerar os itens do dropdown */}
              <SelectFormulario
                label="Prioridade"
                name="prioridade"
                value={form.prioridade}
                onChange={handleChange}
                opcoes={opcoesPrioridade}
              />

              <SelectFormulario
                label="Contato"
                name="contato"
                value={form.contato}
                onChange={handleChange}
                opcoes={opcoesContatos}
                textoVazio="Selecione um contato"
              />

              <CampoFormulario
                label="Local"
                name="local"
                type="text"
                value={form.local}
                onChange={handleChange}
                placeholder="Local do compromisso"
              />
            </FieldsGrid>

            {/* TextAreaFormulario substitui o <label> + <textarea> manual */}
            <TextAreaFormulario
              label="Descrição"
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              placeholder="Descreva o compromisso"
            />

            {/* Botão de envio do formulário */}
            <Button type="submit">
              {editandoId
                ? 'Atualizar compromisso'
                : 'Salvar compromisso'}
            </Button>
            {mensagemSucesso && (
              <MensagemSucesso>
                Compromisso salvo com sucesso! ✓
              </MensagemSucesso>
            )}
          </FormCard>

          {/* ===== LISTA DE COMPROMISSOS CADASTRADOS ===== */}
          <ListCard>
            <h2>Compromissos cadastrados</h2>
            <FilterContainer>
              <FilterButton
                type="button"
                onClick={() => setFiltroPrioridade('todos')}
              >
                Todos
              </FilterButton>

              <FilterButton
                type="button"
                onClick={() => setFiltroPrioridade('alta')}
              >
                Alta
              </FilterButton>

              <FilterButton
                type="button"
                onClick={() => setFiltroPrioridade('media')}
              >
                Média
              </FilterButton>

              <FilterButton
                type="button"
                onClick={() => setFiltroPrioridade('baixa')}
              >
                Baixa
              </FilterButton>
            </FilterContainer>
            {/* Verifica se a lista está vazia para mostrar mensagem ou os itens */}
            {compromissosOrdenados.length === 0 ? (
              <p>Nenhum compromisso cadastrado ainda.</p>
            ) : (
              // .map() percorre cada compromisso e renderiza um AppointmentItem
              compromissosOrdenados.map((item) => {
                // Busca o objeto do contato pelo ID salvo no compromisso
                const contato = contatos.find(
                  (contatoItem) => contatoItem.id.toString() === item.contato.toString()
                );

                return (
                  <AppointmentItem key={item.id}>
                    <div>
                      <strong>{item.titulo}</strong>
                      <p>
                        {item.data} • {item.hora} • <BadgePrioridade prioridade={item.prioridade} />
                      </p>
                      <p>
                        Contato: {contato ? contato.nome : 'Sem contato selecionado'}
                      </p>
                      <p>Local: {item.local || 'Não informado'}</p>
                      <p>{item.descricao || 'Sem descrição adicional.'}</p>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        gap: '8px'
                      }}
                    >
                      <Button
                        type="button"
                        onClick={() => handleEdit(item)}
                      >
                        Editar
                      </Button>

                      <DeleteButton
                        type="button"
                        onClick={() => handleDelete(item.id)}
                      >
                        Excluir
                      </DeleteButton>
                    </div>
                  </AppointmentItem>
                );
              })
            )}
          </ListCard>
        </Wrapper>
      </Container>
    </div>
  );
}

export default Compromissos;
