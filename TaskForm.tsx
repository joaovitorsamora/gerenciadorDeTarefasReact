import { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  ButtonRow,
  FieldGroup,
  FormContainer,
  Grid,
  ResetButton,
  SubmitButton,
} from './TaskForm.styles';
import type { Priority, Status } from '../context/TaskContext';
import { useAuth } from '../context/useAuth';
import { useTasks } from '../context/useTasks';
interface TaskFormState {
  titulo: string;
  projetoNome: string;
  statusTarefa: Status;
  prioridadeTarefa: Exclude<Priority, 'todas'>;
  tags: string;
}
const initialState: TaskFormState = {
  titulo: '',
  projetoNome: '',
  statusTarefa: 'aberta',
  prioridadeTarefa: 'media',
  tags: '',
};
export const TaskForm = () => {
  const [tarefa, setTarefa] = useState<TaskFormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState<'error' | 'success' | ''>('');
  const tarefasApi = import.meta.env.VITE_API_URL_TAREFAS;
  const { token } = useAuth();
  const { fetchTarefas } = useTasks();
  const handleCreate = async () => {
    const titulo = tarefa.titulo.trim();
    if (!titulo) {
      setFeedback('Dê um título para a tarefa antes de adicionar.');
      setFeedbackType('error');
      return;
    }
    if (!token) {
      setFeedback('Sua sessão expirou. Entre novamente para criar tarefas.');
      setFeedbackType('error');
      return;
    }
    if (!tarefasApi) {
      setFeedback('A API de tarefas não está configurada neste ambiente.');
      setFeedbackType('error');
      return;
    }
    const tags = tarefa.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
    try {
      setSubmitting(true);
      setFeedback('');
      setFeedbackType('');
      const response = await fetch(tarefasApi, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          Titulo: titulo,
          ProjetoNome: tarefa.projetoNome.trim(),
          StatusTarefa: tarefa.statusTarefa,
          PrioridadeTarefa: tarefa.prioridadeTarefa,
          Tags: tags,
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.message ?? 'Não foi possível criar a tarefa agora.');
      }
      setTarefa(initialState);
      setFeedback('Tarefa adicionada à sua lista.');
      setFeedbackType('success');
      await fetchTarefas();
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Não foi possível criar a tarefa agora.');
      setFeedbackType('error');
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <FormContainer
      id="nova-tarefa"
      onSubmit={(event) => {
        event.preventDefault();
        void handleCreate();
      }}
    >
      <div className="form-head">
        <div>
          <h2>Nova tarefa</h2>
          <p>Registre em poucos segundos. Você pode editar os detalhes depois.</p>
        </div>
        <span className="badge">Captura rápida</span>
      </div>
      {feedback && (
        <p className={`feedback ${feedbackType}`} role={feedbackType === 'error' ? 'alert' : 'status'}>
          {feedback}
        </p>
      )}
      <FieldGroup>
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          name="titulo"
          type="text"
          value={tarefa.titulo}
          onChange={(event) => setTarefa({ ...tarefa, titulo: event.target.value })}
          placeholder="Exemplo: enviar relatório"
          autoComplete="off"
          required
        />
      </FieldGroup>
      <Grid>
        <FieldGroup>
          <label htmlFor="prioridade">Prioridade</label>
          <select
            id="prioridade"
            value={tarefa.prioridadeTarefa}
            onChange={(event) =>
              setTarefa({
                ...tarefa,
                prioridadeTarefa: event.target.value as TaskFormState['prioridadeTarefa'],
              })
            }
          >
            <option value="alta">Alta</option>
            <option value="media">Média</option>
            <option value="baixa">Baixa</option>
          </select>
        </FieldGroup>
        <FieldGroup>
          <label htmlFor="projeto">Projeto</label>
          <input
            id="projeto"
            type="text"
            value={tarefa.projetoNome}
            onChange={(event) => setTarefa({ ...tarefa, projetoNome: event.target.value })}
            placeholder="Nome do projeto"
            autoComplete="off"
          />
        </FieldGroup>
      </Grid>
      <FieldGroup>
        <label htmlFor="tags">Tags</label>
        <input
          id="tags"
          type="text"
          value={tarefa.tags}
          onChange={(event) => setTarefa({ ...tarefa, tags: event.target.value })}
          placeholder="trabalho, casa, estudo"
          aria-describedby="tags-hint"
          autoComplete="off"
        />
        <span className="hint" id="tags-hint">Separe as tags por vírgula.</span>
      </FieldGroup>
      <ButtonRow>
        <SubmitButton type="submit" disabled={submitting}>
          <Plus aria-hidden="true" size={19} />
          {submitting ? 'Adicionando...' : 'Adicionar tarefa'}
        </SubmitButton>
        <ResetButton
          type="button"
          disabled={submitting}
          onClick={() => {
            setTarefa(initialState);
            setFeedback('');
            setFeedbackType('');
          }}
        >
          Limpar
        </ResetButton>
      </ButtonRow>
    </FormContainer>
  );
};
