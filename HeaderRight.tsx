import { useState } from 'react';
import { AuthActions } from './Header.styles';
import { HeaderLogin } from './HeaderLogin';
import { HeaderRegisterUser } from './HeaderRegisterUser';
import { useAuth } from '../context/useAuth';
import type { LoginInput, RegisterInput } from '../../types';
interface User {
  id?: number;
  nome: string;
  email: string;
  senha: string;
}
type FeedbackType = 'error' | 'success' | '';
export const HeaderRight = () => {
  const { register, login, user } = useAuth();
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginFeedback, setLoginFeedback] = useState('');
  const [loginFeedbackType, setLoginFeedbackType] = useState<FeedbackType>('');
  const [registerFeedback, setRegisterFeedback] = useState('');
  const [registerFeedbackType, setRegisterFeedbackType] = useState<FeedbackType>('');
  const [newUser, setNewUser] = useState<User>({ nome: '', email: '', senha: '' });
  const handleLogin = async (input: LoginInput) => {
    const result = await login(input);
    setLoginFeedback(result.message ?? '');
    setLoginFeedbackType(result.success ? 'success' : 'error');
    if (result.success) {
      setIsLoginOpen(false);
      setNewUser((current) => ({ ...current, senha: '' }));
    }
  };
  const handleRegister = async (input: RegisterInput) => {
    const result = await register(input);
    setRegisterFeedback(result.message ?? '');
    setRegisterFeedbackType(result.success ? 'success' : 'error');
    if (result.success) {
      setIsRegisterOpen(false);
      setLoginFeedback(result.message ?? 'Cadastro criado. Agora faça login.');
      setLoginFeedbackType('success');
      setIsLoginOpen(true);
      setNewUser((current) => ({ ...current, senha: '' }));
    }
  };
  return (
    <AuthActions>
      <HeaderRegisterUser
        isOpen={isRegisterOpen}
        setIsOpen={setIsRegisterOpen}
        handleCreateUser={handleRegister}
        loggedUser={user}
        newUser={newUser}
        setNewUser={setNewUser}
        onClickSignUp={() => {
          setRegisterFeedback('');
          setRegisterFeedbackType('');
          setIsRegisterOpen(true);
        }}
        feedback={registerFeedback}
        feedbackType={registerFeedbackType}
      />
      <HeaderLogin
        handleLogin={handleLogin}
        loggedUser={user}
        newUser={newUser}
        setNewUser={setNewUser}
        isModalOpen={isLoginOpen}
        setIsModalOpen={setIsLoginOpen}
        onClickLogin={() => {
          if (loginFeedbackType !== 'success') {
            setLoginFeedback('');
            setLoginFeedbackType('');
          }
          setIsLoginOpen(true);
        }}
        feedback={loginFeedback}
        feedbackType={loginFeedbackType}
      />
    </AuthActions>
  );
};
