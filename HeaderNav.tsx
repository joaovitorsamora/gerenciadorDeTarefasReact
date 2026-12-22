import { Nav } from './Header.styles';
const links = [
  { label: 'Tarefas', href: '#tarefas' },
  { label: 'Nova tarefa', href: '#nova-tarefa' },
  { label: 'Filtros', href: '#filtros' },
];
export const HeaderNav = () => (
  <Nav aria-label="Navegação principal">
    <ul>
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href}>{link.label}</a>
        </li>
      ))}
    </ul>
  </Nav>
);
