import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { CancelButton, ModalContainer, Overlay, SaveButton } from './Modal.styles';
import type { Priority, Status, TaskListProps } from '../context/TaskContext';
interface ModalProps {
  showModal: boolean;
  tarefaSelecionada: TaskListProps;
  handleEditTask: (id: number, payload: Partial<TaskListProps>) => Promise<boolean>;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
}
export const Modal = ({
  showModal,
  setShowModal,
  tarefaSelecionada,
  handleEditTask,
}: ModalProps) => {
  const [editedTask, setEditedTask] = useState<TaskListProps>(tarefaSelecionada);
  const [tagsText, setTagsText] = useState((tarefaSelecionada.tags ?? []).join(', '));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const firstFieldRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    setEditedTask(tarefaSelecionada);
    setTagsText((tarefaSelecionada.tags ?? []).join(', '));
    setError('');
  }, [tarefaSelecionada]);
  useEffect(() => {
    if (!showModal) return;
    firstFieldRef.current?.focus();
    firstFieldRef.current?.select();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !saving) setShowModal(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [saving, setShowModal, showModal]);
  if (!showModal) return null;
  const dateValue = editedTask.dataCriacao?.slice(0, 10) ?? '';
  const save = async () => {
    if (!editedTask.titulo.trim()) {
      setError('O título não pode ficar vazio.');
      return;
    }
    try {
      setSaving(true);
      setError('');
      const success = await handleEditTask(editedTask.id, {
        ...editedTask,
        titulo: editedTask.titulo.trim(),
        tags: tagsText.split(',').map((tag) => tag.trim()).filter(Boolean),
      });
      if (success) setShowModal(false);
      else setError('Não foi possível salvar. Confira a conexão e tente novamente.');
    } finally {
      setSaving(false);
    }
  };
  return (
    <Overlay onMouseDown={() => !saving && setShowModal(false)}>
      <ModalContainer
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-task-title"
        onMouseDown={(event) => event.stopPropagation()}
        onSubmit={(event) => {
          event.preventDefault();
          void save();
        }}
      >
        <div className="modal-head">
          <div>
            <p className="eyebrow">Detalhes da tarefa</p>
            <h2 id="edit-task-title">Editar tarefa</h2>
          </div>
          <button
            className="close"
            type="button"
            aria-label="Fechar edição"
            disabled={saving}
            onClick={() => setShowModal(false)}
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        {error && <p className="feedback" role="alert">{error}</p>}
        <div className="field">
          <label htmlFor="edit-titulo">Título</label>
          <input
            ref={firstFieldRef}
            id="edit-titulo"
            type="text"
            value={editedTask.titulo}
            onChange={(event) => setEditedTask({ ...editedTask, titulo: event.target.value })}
            required
          />
        </div>
        <div className="grid">
          <div className="field">
            <label htmlFor="edit-prioridade">Prioridade</label>
            <select
              id="edit-prioridade"
              value={editedTask.prioridadeTarefa}
              onChange={(event) =>
                setEditedTask({
                  ...editedTask,
                  prioridadeTarefa: event.target.value as Priority,
                })
              }
            >
              <option value="alta">Alta</option>
              <option value="media">Média</option>
              <option value="baixa">Baixa</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="edit-status">Status</label>
            <select
              id="edit-status"
              value={editedTask.statusTarefa}
              onChange={(event) =>
                setEditedTask({
                  ...editedTask,
                  statusTarefa: event.target.value as Status,
                })
              }
            >
              <option value="aberta">Aberta</option>
              <option value="concluida">Concluída</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="edit-data">Data de criação</label>
          <input
            id="edit-data"
            type="date"
            value={dateValue}
            onChange={(event) =>
              setEditedTask({
                ...editedTask,
                dataCriacao: event.target.value ? `${event.target.value}T12:00:00` : editedTask.dataCriacao,
              })
            }
          />
        </div>
        <div className="field">
          <label htmlFor="edit-tags">Tags</label>
          <input
            id="edit-tags"
            type="text"
            value={tagsText}
            onChange={(event) => setTagsText(event.target.value)}
            placeholder="Separe por vírgula"
            autoComplete="off"
          />
        </div>
        <div className="actions">
          <SaveButton type="submit" disabled={saving}>
            {saving ? 'Salvando...' : 'Salvar alterações'}
          </SaveButton>
          <CancelButton type="button" disabled={saving} onClick={() => setShowModal(false)}>
            Cancelar
          </CancelButton>
        </div>
      </ModalContainer>
    </Overlay>
  );
};
