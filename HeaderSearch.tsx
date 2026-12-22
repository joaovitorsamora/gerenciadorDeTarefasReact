import { Search, X } from 'lucide-react';
import { useFilter } from '../../components/index';
import { SearchForm } from './Header.styles';
export const HeaderSearch = () => {
  const { searchQuery, setSearchQuery } = useFilter();
  return (
    <SearchForm
      role="search"
      aria-label="Buscar tarefas"
      onSubmit={(event) => event.preventDefault()}
    >
      <Search aria-hidden="true" />
      <label className="sr-only" htmlFor="buscar-tarefas">
        Buscar tarefas por título ou tag
      </label>
      <input
        id="buscar-tarefas"
        name="q"
        type="search"
        value={searchQuery}
        placeholder="Buscar por título ou tag"
        autoComplete="off"
        onChange={(event) => setSearchQuery(event.target.value)}
      />
      {searchQuery && (
        <button
          className="clear"
          type="button"
          aria-label="Limpar busca"
          onClick={() => setSearchQuery('')}
        >
          <X aria-hidden="true" size={18} />
        </button>
      )}
    </SearchForm>
  );
};
