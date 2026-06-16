// Importa os hooks useMemo e useState do React
// useMemo: memoriza o resultado de um cálculo para não repetir desnecessariamente
// useState: cria variáveis de estado que atualizam a tela quando mudam
import { useMemo, useState } from 'react';

// Importa o styled-components para criar componentes com estilos CSS
import styled from 'styled-components';

// Importa o cabeçalho lateral
import Cabecalho from '../../components/Cabecalho';

// ===== ESTILOS =====

const Container = styled.div`
  display: flex;
  min-height: 100vh;
`;

const Main = styled.main`
  flex: 1;
  background: #f3f4f6;
  padding: 32px;
`;

const Panel = styled.section`
  max-width: 1040px;
  margin: 0 auto;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
  padding: 28px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
`;

const Title = styled.div`
  h1 {
    margin: 0;
    font-size: 1.9rem;
  }

  p {
    margin: 8px 0 0;
    color: #6b7280;
  }
`;

const Controls = styled.div`
  display: flex;
  gap: 8px;
`;

const Button = styled.button`
  padding: 10px 16px;
  border: none;
  border-radius: 10px;
  background: #4f46e5;
  color: #fff;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #4338ca;
  }
`;

const DaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 18px;
  text-align: center;
  color: #4b5563;
  font-weight: 700;
`;

const DatesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 10px;
`;

// DateCell agora também muda a cor quando está selecionado (clicked)
const DateCell = styled.div`
  min-height: 110px;
  padding: 14px;
  background: ${props => props.today ? '#4f46e5' : props.selected ? '#c7d2fe' : '#eef2ff'};
  color: ${props => props.today ? '#ffffff' : '#111827'};
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;

  /* Efeito visual ao passar o mouse por cima do dia */
  &:hover {
    filter: brightness(0.95);
  }
`;

const Badge = styled.span`
  display: inline-flex;
  justify-content: center;
  padding: 4px 8px;
  background: #4338ca;
  color: #fff;
  border-radius: 999px;
  font-size: 0.75rem;
`;

const Summary = styled.div`
  margin-top: 24px;
  display: grid;
  gap: 14px;
`;

const SummaryItem = styled.div`
  padding: 18px;
  border-radius: 16px;
  background: #f8fafc;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

// ===== COMPONENTE =====

function Agenda() {
  // Estado do mês/ano que está sendo exibido no calendário
  const [currentDate, setCurrentDate] = useState(new Date());

  // Estado do dia clicado pelo usuário (null = nenhum dia selecionado)
  const [diaSelecionado, setDiaSelecionado] = useState(null);

  // Lê os compromissos salvos no localStorage
  // useMemo evita que essa leitura aconteça toda vez que a tela re-renderizar
  const appointments = useMemo(() => {
    const saved = localStorage.getItem('agenda-compromissos');
    return saved ? JSON.parse(saved) : [];
  }, []);

  // Extrai o mês e ano do estado atual
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  // Descobre em qual dia da semana cai o primeiro dia do mês (0=Dom, 6=Sáb)
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  // Descobre quantos dias tem o mês atual
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Array com os nomes dos meses para exibir no cabeçalho
  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
  ];

  // Cria um objeto que mapeia dia -> quantidade de eventos
  // Ex: { 15: 2, 20: 1 } significa que o dia 15 tem 2 eventos e o dia 20 tem 1
  const eventsByDay = useMemo(() => {
    return appointments.reduce((acc, compromisso) => {
      // Separa a data manualmente para evitar erro de fuso horário do JavaScript
      // O split divide "2026-06-15" em ["2026", "06", "15"] e converte para números
      const [ano, mes, dia] = compromisso.data.split('-').map(Number);

      // Só conta o evento se pertencer ao mesmo mês E ano que está sendo exibido
      // Mês vem como "06" (1-12) mas getMonth() retorna 0-11, por isso subtrai 1
      if (ano === currentYear && (mes - 1) === currentMonth) {
        acc[dia] = (acc[dia] || 0) + 1;
      }

      return acc;
    }, {});
  }, [appointments, currentMonth, currentYear]);

  // Filtra os compromissos do dia clicado no mês e ano atual
  // Só recalcula quando o dia selecionado ou o mês/ano mudam
  const eventosDoDia = useMemo(() => {
    if (!diaSelecionado) return [];

    return appointments.filter((compromisso) => {
      const [ano, mes, dia] = compromisso.data.split('-').map(Number);
      return dia === diaSelecionado && (mes - 1) === currentMonth && ano === currentYear;
    });
  }, [diaSelecionado, appointments, currentMonth, currentYear]);

  // Monta o array de células do calendário
  // Primeiro adiciona células vazias para alinhar o dia 1 ao dia correto da semana
  // Depois adiciona as células com os dias do mês
  const days = useMemo(() => {
    const list = [];

    // Células vazias antes do dia 1
    for (let i = 0; i < firstDay; i += 1) {
      list.push({ empty: true, key: `empty-${i}` });
    }

    // Células dos dias do mês
    for (let day = 1; day <= daysInMonth; day += 1) {
      list.push({
        key: `day-${day}`,
        day,
        // Verifica se é o dia de hoje
        today:
          day === new Date().getDate() &&
          currentMonth === new Date().getMonth() &&
          currentYear === new Date().getFullYear(),
        // Quantidade de eventos neste dia
        count: eventsByDay[day] || 0,
      });
    }

    return list;
  }, [daysInMonth, eventsByDay, firstDay, currentMonth, currentYear]);

  // Navega para o mês anterior
  const handlePreviousMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    setDiaSelecionado(null); // Fecha o painel de eventos ao trocar de mês
  };

  // Navega para o próximo mês
  const handleNextMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    setDiaSelecionado(null); // Fecha o painel de eventos ao trocar de mês
  };

  return (
    <Container>
      <Cabecalho />
      <Main>
        <Panel>
          <Header>
            <Title>
              <h1>Agenda</h1>
              <p>Clique em um dia para ver os compromissos.</p>
            </Title>
            <Controls>
              <Button onClick={handlePreviousMonth}>Mês anterior</Button>
              <Button onClick={handleNextMonth}>Próximo mês</Button>
            </Controls>
          </Header>

          <div>
            <h2>{monthNames[currentMonth]} {currentYear}</h2>

            {/* Cabeçalho com os dias da semana */}
            <DaysGrid>
              <div>Dom</div>
              <div>Seg</div>
              <div>Ter</div>
              <div>Qua</div>
              <div>Qui</div>
              <div>Sex</div>
              <div>Sáb</div>
            </DaysGrid>

            {/* Grade com os dias do mês */}
            <DatesGrid>
              {days.map((item) =>
                item.empty ? (
                  // Célula vazia para alinhar o calendário
                  <div key={item.key} />
                ) : (
                  // Célula de dia clicável
                  // Ao clicar, salva o número do dia no estado diaSelecionado
                  <DateCell
                    key={item.key}
                    today={item.today}
                    selected={item.day === diaSelecionado}
                    onClick={() => setDiaSelecionado(
                      // Se clicar no mesmo dia já selecionado, fecha o painel
                      item.day === diaSelecionado ? null : item.day
                    )}
                  >
                    <span>{item.day}</span>
                    {/* Exibe o badge de quantidade de eventos se houver algum */}
                    {item.count > 0 && <Badge>{item.count} evento(s)</Badge>}
                  </DateCell>
                )
              )}
            </DatesGrid>
          </div>

          {/* ===== PAINEL DE EVENTOS DO DIA SELECIONADO ===== */}
          {/* Só aparece quando um dia está selecionado */}
          {diaSelecionado && (
            <div style={{ marginTop: 24, padding: 20, background: '#f8fafc', borderRadius: 16 }}>
              <h3 style={{ margin: '0 0 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>
                  Compromissos em {diaSelecionado}/{currentMonth + 1}/{currentYear}
                </span>
                {/* Botão para fechar o painel */}
                <button
                  onClick={() => setDiaSelecionado(null)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', color: '#6b7280' }}
                >
                  ✕ fechar
                </button>
              </h3>

              {/* Se não houver eventos no dia, mostra mensagem */}
              {eventosDoDia.length === 0 ? (
                <p style={{ color: '#6b7280', margin: 0 }}>Nenhum compromisso neste dia.</p>
              ) : (
                // Percorre e exibe cada compromisso do dia selecionado
                eventosDoDia.map((evento) => (
                  <div
                    key={evento.id}
                    style={{ padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}
                  >
                    <strong>{evento.titulo}</strong>
                    <p style={{ margin: '4px 0', color: '#6b7280' }}>
                      {evento.hora} • Prioridade: {evento.prioridade}
                      {evento.local ? ` • ${evento.local}` : ''}
                    </p>
                    {evento.descricao && (
                      <p style={{ margin: 0, color: '#374151' }}>{evento.descricao}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* Resumo no rodapé do calendário */}
          <Summary>
            <SummaryItem>
              <span>Total de compromissos</span>
              <strong>{appointments.length}</strong>
            </SummaryItem>
            <SummaryItem>
              <span>Mês exibido</span>
              <strong>{monthNames[currentMonth]}</strong>
            </SummaryItem>
          </Summary>
        </Panel>
      </Main>
    </Container>
  );
}

export default Agenda;
