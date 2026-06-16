import { useMemo } from 'react';
import './estilo.css';
import Cabecalho from '../../components/Cabecalho';
import styled from 'styled-components';

const ContainerGeral = styled.div`
  display: flex;
`;

const ConteudoPrincipal = styled.main`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background-color: #f3f4f6;
  padding: 32px;
`;

const Calendar = styled.section`
  width: 100%;
  max-width: 980px;
  padding: 28px;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const DaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  text-align: center;
  gap: 10px;
  margin-bottom: 16px;
  font-weight: 700;
  color: #4b5563;
`;

const DatesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 10px;
`;

const DateCell = styled.div`
  min-height: 90px;
  padding: 12px;
  border-radius: 14px;
  background: ${(props) => (props.today ? '#4f46e5' : '#eef2ff')};
  color: ${(props) => (props.today ? '#ffffff' : '#111827')};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const Badge = styled.span`
  margin-top: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  font-size: 0.75rem;
  color: #ffffff;
  background: #4338ca;
  border-radius: 999px;
  padding: 4px 0;
`;

function Home() {
  const now = useMemo(() => new Date(), []);
  const month = now.getMonth();
  const year = now.getFullYear();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const compromissos = useMemo(() => {
    const saved = localStorage.getItem('agenda-compromissos');
    return saved ? JSON.parse(saved) : [];
  }, []);

  const eventosPorDia = useMemo(() => {
    return compromissos.reduce((acc, compromisso) => {
      const [ano, mes, dia] = compromisso.data.split('-').map(Number);
      if (ano === year && (mes - 1) === month)  {
        acc[dia] = (acc[dia] || 0) + 1;
      }
      return acc;
    }, {});
}, [compromissos, year, month]);

  const possuiEventosNoMes =
  Object.keys(eventosPorDia).length > 0;

  const days = useMemo(() => {
    const itens = [];
    for (let index = 0; index < firstDay; index += 1) {
      itens.push({ key: `empty-${index}` });
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      itens.push({
        key: `day-${day}`,
        day,
        today: day === now.getDate(),
        count: eventosPorDia[day] || 0,
      });
    }
    return itens;
  }, [firstDay, daysInMonth, eventosPorDia, now]);

  const monthNames = [
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
    'Outubro',
    'Novembro',
    'Dezembro',
  ];

  return (
    <ContainerGeral>
      <Cabecalho />
      <ConteudoPrincipal>
        <Calendar>
          <Header>
            <div>
              <h1>{monthNames[month]} {year}</h1>
              <p>Visão geral do mês e compromissos cadastrados.</p>
            </div>
            <div>
              <strong>{compromissos.length}</strong> compromisso(s) salvo(s)
            </div>
          </Header>
          <DaysGrid>
            <div>Dom</div>
            <div>Seg</div>
            <div>Ter</div>
            <div>Qua</div>
            <div>Qui</div>
            <div>Sex</div>
            <div>Sáb</div>
          </DaysGrid>
          <DatesGrid>
            {days.map((item) =>
              item.day ? (
                <DateCell key={item.key} today={item.today}>
                  <span>{item.day}</span>
                  {item.count > 0 ? (
                    <Badge>{item.count} compromisso(s)</Badge>
                  ) : null}
                </DateCell>
              ) : (
                <div key={item.key} />
              )
            )}
          </DatesGrid>
          {!possuiEventosNoMes && (
            <p
              style={{
                textAlign: 'center',
                marginTop: '20px',
                color: '#6b7280',
              }}
            >
              Nenhum compromisso cadastrado neste mês.
            </p>
          )}
        </Calendar>
      </ConteudoPrincipal>
    </ContainerGeral>
  );
}

export default Home;

///*https://elfsight.com/pt/blog/how-to-make-a-simple-html-calendar/*