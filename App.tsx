import { Suspense } from 'react';
import { Header } from './components/Header/Header';
import { Filter } from './components/Filter/Filter';
import { List } from './components/List/List';
import { Footer } from './components/Footer/Footer';
import { Layout } from './components/Layout/Layout';
import { Aside } from './components/Aside/Aside';
import { FilterProvide } from './components';
import LoadingThreeDotsJumping from './components/LoadingThreeDotsJumping/LoadingThreeDotsJumping';
import {
  AppGrid,
  AsideArea,
  FooterArea,
  HeaderArea,
  SectionArea,
  SessionState,
  SkipLink,
  WelcomePanel,
} from './LayoutRoot.styles';
import Task from './components/Task/Task';
import TaskList from './components/TaskList/TaskList';
import { useAuth } from './components/context/useAuth';
function App() {
  const { loadingSession, user } = useAuth();
  if (loadingSession) {
    return (
      <SessionState aria-live="polite">
        <LoadingThreeDotsJumping label="Carregando sua sessão" />
        <h1>Preparando seu dia</h1>
        <p>Estamos conferindo sua sessão para abrir suas tarefas com segurança.</p>
      </SessionState>
    );
  }
  return (
    <FilterProvide>
      <SkipLink href="#conteudo">Pular para o conteúdo</SkipLink>
      <AppGrid id="inicio">
        <HeaderArea>
          <Header />
        </HeaderArea>
        <AsideArea>
          <Aside>
            <List />
            <Filter />
          </Aside>
        </AsideArea>
        <SectionArea id="conteudo">
          <Layout>
            {user ? (
              <Suspense fallback={<LoadingThreeDotsJumping label="Carregando tarefas" />}>
                <Task />
                <TaskList />
              </Suspense>
            ) : (
              <WelcomePanel aria-labelledby="welcome-title">
                <p className="eyebrow">Produtividade sem ruído</p>
                <h1 id="welcome-title">Seu dia, em ordem.</h1>
                <p className="lead">
                  Entre ou crie sua conta para organizar tarefas por prioridade, status e tags.
                  A busca e os filtros ficam sempre à mão, no celular e no computador.
                </p>
                <div className="features">
                  <article className="feature">
                    <strong>Prioridade clara</strong>
                    <span>Veja primeiro o que pede atenção e deixe o restante em segundo plano.</span>
                  </article>
                  <article className="feature">
                    <strong>Busca rápida</strong>
                    <span>Encontre tarefas pelo título ou pelas tags sem recarregar a página.</span>
                  </article>
                  <article className="feature">
                    <strong>Tema do seu jeito</strong>
                    <span>Alterne entre claro e escuro e continue de onde parou.</span>
                  </article>
                </div>
              </WelcomePanel>
            )}
          </Layout>
        </SectionArea>
        <FooterArea>
          <Footer />
        </FooterArea>
      </AppGrid>
    </FilterProvide>
  );
}
export default App;
