import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, CircleAlert, Inbox, Pencil, RefreshCw, SearchX, Trash2 } from 'lucide-react';
import {
  Card,
  Feedback,
  GroupTitle,
  InfoArea,
  ListContainer,
  ListHead,
  ListItem,
  ListSection,
  PriorityStyle,
  ReactPaginateStyle,
  SkeletonList,
  StatePanel,
  Tag,
} from './TaskList.styles';
import { Modal } from './Modal';
import { useFilter } from '../../components/index';
import { useTasks } from '../context/useTasks';
import type { Status, TaskListProps } from '../context/TaskContext';
import { useAuth } from '../context/useAuth';
export type TaskUpdatePayload = {
  id?: number;
  statusTarefa: Status;
};
const priorityLabels: Record<string, string> = {
  alta: 'Alta',
  media: 'Média',
  baixa: 'Baixa',
  todas: 'Sem prioridade',
};
const statusLabels: Record<string, string> = {
  aberta: 'Aberta',
  concluida: 'Concluída',
};
const formatDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Sem data';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};
const TaskList = () => {
  const [showModal, setShowModal] = useState(false);
  const [tarefaSelecionada, setTarefaSelecionada] = useState<TaskListProps>();
  const [currentPage, setCurrentPage] = useState(0);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [feedback, setFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState<'error' | 'success' | ''>('');
  const { token, user } = useAuth();
  const {
    searchItemValue,
    selectedPriority,
    selectedStatus,
    selectedTag,
    searchQuery,
    groupBy,
    clearFilters,
    hasActiveFilters,
  } = useFilter();
  const { lista, setLista, loading, error, fetchTarefas, postPerPage } = useTasks();
  const tarefasApi = import.meta.env.VITE_API_URL_TAREFAS;
  useEffect(() => {
    setCurrentPage(0);
  }, [searchQuery, selectedPriority, selectedStatus, selectedTag, groupBy]);
  const pageCount = Math.ceil(searchItemValue.length / postPerPage);
  useEffect(() => {
    if (pageCount > 0 && currentPage >= pageCount) setCurrentPage(pageCount - 1);
  }, [currentPage, pageCount]);
  const currentPost = useMemo(() => {
    const start = currentPage * postPerPage;
    return searchItemValue.slice(start, start + postPerPage);
  }, [currentPage, postPerPage, searchItemValue]);
  const groups = useMemo(() => {
    if (groupBy === 'nenhum') return [{ label: '', tasks: currentPost }];
    const map = new Map<string, TaskListProps[]>();
    currentPost.forEach((task) => {
      const key = groupBy === 'status' ? task.statusTarefa : task.prioridadeTarefa;
      map.set(key, [...(map.get(key) ?? []), task]);
    });
    return [...map.entries()].map(([key, tasks]) => ({
      label: groupBy === 'status' ? statusLabels[key] ?? key : priorityLabels[key] ?? key,
      tasks,
    }));
  }, [currentPost, groupBy]);
  if (!user) return null;
  const showFeedback = (message: string, type: 'error' | 'success') => {
    setFeedback(message);
    setFeedbackType(type);
  };
  const handleDeleteTask = async (id: number) => {
    if (!token || !tarefasApi) {
      showFeedback('Não foi possível excluir. Confira sua sessão e a configuração da API.', 'error');
      return;
    }
    try {
      setBusyId(id);
      const response = await fetch(`${tarefasApi}/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) throw new Error('Não foi possível excluir a tarefa agora.');
      setLista((prev) => prev.filter((task) => task.id !== id));
      setConfirmDeleteId(null);
      showFeedback('Tarefa excluída.', 'success');
    } catch (err) {
      showFeedback(err instanceof Error ? err.message : 'Não foi possível excluir a tarefa agora.', 'error');
    } finally {
      setBusyId(null);
    }
  };
  const handleEditTask = async (id: number, payload: Partial<TaskListProps>): Promise<boolean> => {
    if (!token || !tarefasApi) {
      showFeedback('Não foi possível salvar. Confira sua sessão e a configuração da API.', 'error');
      return false;
    }
    try {
      setBusyId(id);
      const { id: ignoredId, ...dadosAtualizados } = payload;
      void ignoredId;
      const response = await fetch(`${tarefasApi}/${id}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dadosAtualizados),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message ?? data?.error ?? 'Não foi possível atualizar a tarefa agora.');
      }
      setLista((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...dadosAtualizados } : item))
      );
      showFeedback('Tarefa atualizada.', 'success');
      return true;
    } catch (err) {
      showFeedback(err instanceof Error ? err.message : 'Não foi possível atualizar a tarefa agora.', 'error');
      return false;
    } finally {
      setBusyId(null);
    }
  };
  const handleChecked = async (tarefa: TaskListProps) => {
    const statusOriginal = tarefa.statusTarefa;
    const novoStatus: Status = statusOriginal === 'aberta' ? 'concluida' : 'aberta';
    setLista((prev) =>
      prev.map((item) => (item.id === tarefa.id ? { ...item, statusTarefa: novoStatus } : item))
    );
    const success = await handleEditTask(tarefa.id, { statusTarefa: novoStatus });
    if (!success) {
      setLista((prev) =>
        prev.map((item) =>
          item.id === tarefa.id ? { ...item, statusTarefa: statusOriginal } : item
        )
      );
    }
  };
  const resultLabel =
    searchItemValue.length === 1 ? '1 tarefa encontrada' : `${searchItemValue.length} tarefas encontradas`;
  return (
    <ListSection aria-labelledby="lista-title">
      <ListHead>
        <div>
          <h2 id="lista-title">Sua lista</h2>
          <p>Marque, edite ou exclua sem sair desta tela.</p>
        </div>
        {!loading && !error && <span className="result-count">{resultLabel}</span>}
      </ListHead>
      {feedback && (
        <Feedback $tone={feedbackType === 'error' ? 'error' : 'success'} role={feedbackType === 'error' ? 'alert' : 'status'}>
          {feedback}
        </Feedback>
      )}
      {loading ? (
        <div aria-live="polite" aria-label="Carregando tarefas">
          <SkeletonList aria-hidden="true">
            <div className="skeleton" />
            <div className="skeleton" />
            <div className="skeleton" />
          </SkeletonList>
          <p style={{ marginTop: 14 }}>Carregando suas tarefas...</p>
        </div>
      ) : error ? (
        <StatePanel $tone="error" role="alert">
          <span className="state-icon">
            <CircleAlert aria-hidden="true" size={28} />
          </span>
          <h3>Não deu para carregar</h3>
          <p>{error}</p>
          <button type="button" onClick={() => void fetchTarefas()}>
            <RefreshCw aria-hidden="true" size={18} /> Tentar novamente
          </button>
        </StatePanel>
      ) : searchItemValue.length === 0 ? (
        <StatePanel>
          <span className="state-icon">
            {hasActiveFilters ? <SearchX aria-hidden="true" size={28} /> : <Inbox aria-hidden="true" size={28} />}
          </span>
          <h3>{hasActiveFilters ? 'Nada por aqui com esses filtros' : 'Sua lista está vazia'}</h3>
          <p>
            {hasActiveFilters
              ? 'Ajuste a busca ou limpe os filtros para ver outras tarefas.'
              : lista.length === 0
                ? 'Crie a primeira tarefa no formulário acima e comece o dia com uma coisa clara.'
                : 'Nenhuma tarefa corresponde à visão atual.'}
          </p>
          {hasActiveFilters && (
            <button type="button" onClick={clearFilters}>Limpar filtros</button>
          )}
        </StatePanel>
      ) : (
        <>
          {groups.map((group) => (
            <div key={group.label || 'todas'}>
              {group.label && <GroupTitle>{group.label}</GroupTitle>}
              <ListContainer>
                {group.tasks.map((tarefa) => {
                  const done = tarefa.statusTarefa === 'concluida';
                  const priority = tarefa.prioridadeTarefa || 'todas';
                  return (
                    <ListItem key={tarefa.id}>
                      <Card $done={done}>
                        <input
                          className="check"
                          type="checkbox"
                          id={`tarefa-${tarefa.id}`}
                          checked={done}
                          disabled={busyId === tarefa.id}
                          onChange={() => void handleChecked(tarefa)}
                          aria-label={`${done ? 'Reabrir' : 'Concluir'} tarefa ${tarefa.titulo}`}
                        />
                        <div className="content">
                          <div className="title-row">
                            <label className="title" htmlFor={`tarefa-${tarefa.id}`}>
                              {tarefa.titulo}
                            </label>
                            <div className="actions">
                              <button
                                className="icon-action"
                                type="button"
                                disabled={busyId === tarefa.id}
                                aria-label={`Editar tarefa ${tarefa.titulo}`}
                                title="Editar"
                                onClick={() => {
                                  setTarefaSelecionada(tarefa);
                                  setShowModal(true);
                                }}
                              >
                                <Pencil aria-hidden="true" size={18} />
                              </button>
                              <button
                                className="icon-action danger"
                                type="button"
                                disabled={busyId === tarefa.id}
                                aria-label={`Excluir tarefa ${tarefa.titulo}`}
                                title="Excluir"
                                onClick={() => setConfirmDeleteId(tarefa.id)}
                              >
                                <Trash2 aria-hidden="true" size={18} />
                              </button>
                            </div>
                          </div>
                          <InfoArea>
                            <PriorityStyle $level={priority}>
                              {priorityLabels[priority] ?? priority}
                            </PriorityStyle>
                            <span className="status">{statusLabels[tarefa.statusTarefa] ?? tarefa.statusTarefa}</span>
                            <time className="date" dateTime={tarefa.dataCriacao}>
                              <CalendarDays aria-hidden="true" size={16} />
                              {formatDate(tarefa.dataCriacao)}
                            </time>
                            {(tarefa.tags ?? []).map((tag) => (
                              <Tag key={`${tarefa.id}-${tag}`}>{tag}</Tag>
                            ))}
                          </InfoArea>
                          {confirmDeleteId === tarefa.id && (
                            <div className="confirm-delete" role="alert">
                              <span>Excluir esta tarefa?</span>
                              <button
                                className="delete"
                                type="button"
                                disabled={busyId === tarefa.id}
                                onClick={() => void handleDeleteTask(tarefa.id)}
                              >
                                {busyId === tarefa.id ? 'Excluindo...' : 'Excluir'}
                              </button>
                              <button
                                className="keep"
                                type="button"
                                disabled={busyId === tarefa.id}
                                onClick={() => setConfirmDeleteId(null)}
                              >
                                Manter
                              </button>
                            </div>
                          )}
                        </div>
                      </Card>
                    </ListItem>
                  );
                })}
              </ListContainer>
            </div>
          ))}
          {pageCount > 1 && (
            <ReactPaginateStyle
              previousLabel="Anterior"
              nextLabel="Próxima"
              breakLabel="..."
              pageCount={pageCount}
              forcePage={currentPage}
              onPageChange={(event) => setCurrentPage(event.selected)}
              containerClassName="pagination"
              activeClassName="active"
              disabledClassName="disabled"
              previousClassName="previousNextButton"
              nextClassName="previousNextButton"
              pageLinkClassName="page-link"
              ariaLabel="Paginação de tarefas"
            />
          )}
        </>
      )}
      {showModal && tarefaSelecionada && (
        <Modal
          showModal={showModal}
          tarefaSelecionada={tarefaSelecionada}
          handleEditTask={handleEditTask}
          setShowModal={setShowModal}
        />
      )}
    </ListSection>
  );
};
export default TaskList;
