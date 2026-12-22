import { useMemo } from 'react';
import { useFilter } from '../context/useFilter';
import { useTasks } from '../context/useTasks';
import { useAuth } from '../context/useAuth';
import type { GroupOption, SortOption } from '../context/FilterContext';
import { Group, Header, Heading, OptionsContainer, Stats } from './TaskHeader.styles';
export const TaskHeader = () => {
  const { lista } = useTasks();
  const { user } = useAuth();
  const { sortBy, setSortBy, groupBy, setGroupBy } = useFilter();
  const stats = useMemo(() => {
    const done = lista.filter((task) => task.statusTarefa === 'concluida').length;
    const open = lista.filter((task) => task.statusTarefa === 'aberta').length;
    const high = lista.filter((task) => task.prioridadeTarefa === 'alta' && task.statusTarefa === 'aberta').length;
    const progress = lista.length === 0 ? 0 : Math.round((done / lista.length) * 100);
    return { done, open, high, progress };
  }, [lista]);
  const firstName = user?.nome.split(' ')[0];
  return (
    <Header id="tarefas">
      <Heading>
        <div>
          <p className="eyebrow">Painel de tarefas</p>
          <h1>{firstName ? `Olá, ${firstName}.` : 'Suas tarefas.'}</h1>
          <p className="lead">
            Organize o dia com calma. Comece pelas prioridades abertas e avance uma tarefa de cada vez.
          </p>
        </div>
        <Stats aria-label="Resumo das tarefas">
          <article className="stat">
            <strong>{stats.open}</strong>
            <span>Abertas</span>
          </article>
          <article className="stat">
            <strong>{stats.high}</strong>
            <span>Alta prioridade</span>
          </article>
          <article className="stat">
            <strong>{stats.done}</strong>
            <span>Concluídas</span>
          </article>
          <div className="progress">
            <div className="progress-head">
              <span>Progresso geral</span>
              <span>{stats.progress}%</span>
            </div>
            <div
              className="bar"
              role="progressbar"
              aria-label="Progresso geral"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={stats.progress}
            >
              <i style={{ width: `${stats.progress}%` }} />
            </div>
          </div>
        </Stats>
      </Heading>
      <OptionsContainer>
        <Group>
          <label htmlFor="ordenar">Ordenar por</label>
          <select
            id="ordenar"
            name="ordenar"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as SortOption)}
          >
            <option value="data">Mais recentes</option>
            <option value="prioridade">Prioridade</option>
            <option value="titulo">Título</option>
          </select>
        </Group>
        <Group>
          <label htmlFor="agrupar">Agrupar por</label>
          <select
            id="agrupar"
            name="agrupar"
            value={groupBy}
            onChange={(event) => setGroupBy(event.target.value as GroupOption)}
          >
            <option value="nenhum">Sem agrupamento</option>
            <option value="status">Status</option>
            <option value="prioridade">Prioridade</option>
          </select>
        </Group>
      </OptionsContainer>
    </Header>
  );
};
