import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { RegisterInput } from '../../types';
import { useAuth } from '../context/useAuth';
import {
  CancelButton,
  Modal,
  Overlay,
  RegisterButton,
  SubmitButton,
} from './HeaderLogin.styles';
interface User {
  id?: number;
  nome: string;
  email: string;
  senha: string;
}
interface HeaderRegisterProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleCreateUser: (input: RegisterInput) => Promise<void>;
  onClickSignUp: () => void;
  newUser: User;
  setNewUser: React.Dispatch<React.SetStateAction<User>>;
  loggedUser: User | null;
  feedback: string;
  feedbackType: 'error' | 'success' | '';
}
export const HeaderRegisterUser = ({
  loggedUser,
  onClickSignUp,
  isOpen,
  setIsOpen,
  handleCreateUser,
  newUser,
  setNewUser,
  feedback,
  feedbackType,
}: HeaderRegisterProps) => {
  const { loadingAuth } = useAuth();
  const firstFieldRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    firstFieldRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isOpen, setIsOpen]);
  if (loggedUser) return null;
  return (
    <>
      <RegisterButton type="button" onClick={onClickSignUp}>Criar conta</RegisterButton>
      {isOpen && (
        <Overlay onMouseDown={() => setIsOpen(false)}>
          <Modal
            role="dialog"
            aria-modal="true"
            aria-labelledby="register-title"
            onMouseDown={(event) => event.stopPropagation()}
            onSubmit={(event) => {
              event.preventDefault();
              void handleCreateUser({
                nome: newUser.nome,
                email: newUser.email,
                senha: newUser.senha,
              });
            }}
          >
            <div className="modal-head">
              <div>
                <p className="eyebrow">Comece agora</p>
                <h2 id="register-title">Criar conta</h2>
                <p className="intro">Um cadastro simples para guardar e organizar suas tarefas.</p>
              </div>
              <button className="close" type="button" aria-label="Fechar cadastro" onClick={() => setIsOpen(false)}>
                <X aria-hidden="true" size={20} />
              </button>
            </div>
            {feedback && (
              <p className={`feedback ${feedbackType}`} role={feedbackType === 'error' ? 'alert' : 'status'}>
                {feedback}
              </p>
            )}
            <div className="field">
              <label htmlFor="cadastro-nome">Nome</label>
              <input
                ref={firstFieldRef}
                id="cadastro-nome"
                name="nome"
                type="text"
                autoComplete="name"
                placeholder="Seu nome"
                value={newUser.nome}
                onChange={(event) => setNewUser({ ...newUser, nome: event.target.value })}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="cadastro-email">Email</label>
              <input
                id="cadastro-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="voce@exemplo.com"
                value={newUser.email}
                onChange={(event) => setNewUser({ ...newUser, email: event.target.value })}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="cadastro-senha">Senha</label>
              <input
                id="cadastro-senha"
                name="senha"
                type="password"
                autoComplete="new-password"
                placeholder="Crie uma senha"
                value={newUser.senha}
                onChange={(event) => setNewUser({ ...newUser, senha: event.target.value })}
                required
              />
            </div>
            <div className="actions">
              <SubmitButton type="submit" disabled={loadingAuth}>
                {loadingAuth ? 'Criando...' : 'Criar conta'}
              </SubmitButton>
              <CancelButton type="button" disabled={loadingAuth} onClick={() => setIsOpen(false)}>
                Cancelar
              </CancelButton>
            </div>
          </Modal>
        </Overlay>
      )}
    </>
  );
};
