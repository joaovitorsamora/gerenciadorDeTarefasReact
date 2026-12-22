import { Check } from 'lucide-react';
import { Brand } from './Header.styles';
export const HeaderLogo = () => (
  <Brand href="#inicio" aria-label="Produtivo, voltar ao início">
    <span className="mark" aria-hidden="true">
      <Check strokeWidth={3} />
    </span>
    <span>Produtivo</span>
  </Brand>
);
