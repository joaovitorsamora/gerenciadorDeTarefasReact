import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { TaskContext, type TaskListProps } from './TaskContext';
import { jwtDecode } from 'jwt-decode';
import { useAuth } from './useAuth';
interface TokenPayload {
  nameid: string;
  email: string;
  exp: number;
}
export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const { token, user } = useAuth();
  const [lista, setLista] = useState<TaskListProps[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const tarefasApi = import.meta.env.VITE_API_URL_TAREFAS;
  const postPerPage = 6;
  const [pageCount, setPageCount] = useState(0);
  const fetchTarefas = useCallback(async () => {
    if (!token || !user) {
      setLista([]);
      setPageCount(0);
      setError('');
      setLoading(false);
      return;
    }
    if (!tarefasApi) {
      setError('A API de tarefas não está configurada neste ambiente.');
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError('');
      const decoded = jwtDecode<TokenPayload>(token);
      const idFromToken = Number(decoded.nameid);
      const response = await fetch(tarefasApi, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) throw new Error('Não foi possível carregar suas tarefas agora.');
      const data: TaskListProps[] = await response.json();
      const tarefasDoUsuario = data
        .filter((task) => task.usuarioId === idFromToken)
        .map((task) => ({ ...task, tags: Array.isArray(task.tags) ? task.tags : [] }));
      setLista(tarefasDoUsuario);
      setPageCount(Math.ceil(tarefasDoUsuario.length / postPerPage));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível carregar suas tarefas agora.');
    } finally {
      setLoading(false);
    }
  }, [tarefasApi, token, user]);
  useEffect(() => {
    void fetchTarefas();
  }, [fetchTarefas]);
  return (
    <TaskContext.Provider
      value={{ lista, setLista, loading, error, fetchTarefas, pageCount, postPerPage }}
    >
      {children}
    </TaskContext.Provider>
  );
};
