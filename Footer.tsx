import { Container, FooterContainer, Link } from './Footer.styles';
const links = [
  { label: 'Início', href: '#inicio' },
  { label: 'Tarefas', href: '#tarefas' },
  { label: 'Filtros', href: '#filtros' },
];
export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <FooterContainer>
      <Container>
        <span>
          <span className="brand">Produtivo</span> · {year}
        </span>
        <nav aria-label="Links do rodapé">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </FooterContainer>
  );
};
