import { ListAside, ListSubtitle, ListTitle } from './List.styles';
import { ListNav } from './ListNav';
export const List = () => (
  <ListAside aria-labelledby="listas-title">
    <ListTitle id="listas-title">Visões rápidas</ListTitle>
    <ListSubtitle>Um atalho para o que importa agora.</ListSubtitle>
    <ListNav />
  </ListAside>
);
