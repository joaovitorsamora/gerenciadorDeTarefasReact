import { useEffect, useRef } from 'react';
import { LogOut, X } from 'lucide-react';
import {
  CancelButton,
  LoginButton,
  Modal,
  Overlay,
  SubmitButton,
  UserContainer,
} from './HeaderLogin.styles';
import type { LoginInput } from '../../types';
import { useAuth } from '../context/useAuth';
interface User {
  id?: number;
  nome: string;
  email: string;
  senha: string;
}
interface HeaderLoginProps {
  onClickLogin: () => void;
  newUser: User;
  setNewUser: React.Dispatch<React.SetStateAction<User>>;
  handleLogin: (input: LoginInput) => Promise<void>;
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  loggedUser: User | null;
  feedback: string;
  feedbackType: 'error' | 'success' | '';
}
export const HeaderLogin = ({
  onClickLogin,
  isModalOpen,
  setIsModalOpen,
  handleLogin,
  newUser,
  setNewUser,
  loggedUser,
  feedback,
  feedbackType,
}: HeaderLoginProps) => {
  const { logout, loadingAuth } = useAuth();
  const firstFieldRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!isModalOpen) return;
    firstFieldRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsModalOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isModalOpen, setIsModalOpen]);
  if (loggedUser) {
    const initials = loggedUser.nome
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('');
    return (
      <UserContainer>
        <span className="identity">
          <strong>{loggedUser.nome}</strong>
          <span>{loggedUser.email}</span>
        </span>
        <span className="avatar" aria-hidden="true">{initials || 'P'}</span>
        <button className="logout" type="button" onClick={logout} aria-label="Sair da conta" title="Sair">
          <LogOut aria-hidden="true" size={19} />
        </button>
      </UserContainer>
    );
  }
  return (
    <>
      <LoginButton type="button" onClick={onClickLogin}>Entrar</LoginButton>
      {isModalOpen && (
        <Overlay onMouseDown={() => setIsModalOpen(false)}>
          <Modal
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            onMouseDown={(event) => event.stopPropagation()}
            onSubmit={(event) => {
              event.preventDefault();
              void handleLogin({ nome: newUser.nome, senha: newUser.senha });
            }}
          >
            <div className="modal-head">
              <div>
                <p className="eyebrow">Bem-vindo de volta</p>
                <h2 id="login-title">Entrar</h2>
                <p className="intro">Acesse suas tarefas e continue o dia de onde parou.</p>
              </div>
              <button className="close" type="button" aria-label="Fechar login" onClick={() => setIsModalOpen(false)}>
                <X aria-hidden="true" size={20} />
              </button>
            </div>
            {feedback && (
              <p className={`feedback ${feedbackType}`} role={feedbackType === 'error' ? 'alert' : 'status'}>
                {feedback}
              </p>
            )}
            <div className="field">
              <label htmlFor="login-nome">Nome</label>
              <input
                ref={firstFieldRef}
                id="login-nome"
                name="nome"
                type="text"
                autoComplete="username"
                placeholder="Digite seu nome"
                value={newUser.nome}
                onChange={(event) => setNewUser({ ...newUser, nome: event.target.value })}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="login-senha">Senha</label>
              <input
                id="login-senha"
                name="senha"
                type="password"
                autoComplete="current-password"
                placeholder="Digite sua senha"
                value={newUser.senha}
                onChange={(event) => setNewUser({ ...newUser, senha: event.target.value })}
                required
              />
            </div>
            <div className="actions">
              <SubmitButton type="submit" disabled={loadingAuth}>
                {loadingAuth ? 'Entrando...' : 'Entrar'}
              </SubmitButton>
              <CancelButton type="button" disabled={loadingAuth} onClick={() => setIsModalOpen(false)}>
                Cancelar
              </CancelButton>
            </div>
          </Modal>
        </Overlay>
      )}
    </>
  );
};
