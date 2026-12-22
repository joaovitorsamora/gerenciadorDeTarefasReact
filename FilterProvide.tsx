import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { FilterContext, type GroupOption, type SortOption } from './FilterContext';
import { useTasks } from './useTasks';
const priorityWeight: Record<string, number> = {
  alta: 0,
  media: 1,
  baixa: 2,
  todas: 3,
};
export const FilterProvide = ({ children }: { children: ReactNode }) => {
  const { lista } = useTasks();
  const [selectedPriority, setSelectedPriority] = useState('todas');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('data');
  const [groupBy, setGroupBy] = useState<GroupOption>('nenhum');
  const clearFilters = useCallback(() => {
    setSelectedPriority('todas');
    setSelectedStatus('');
    setSelectedTag('');
    setSearchQuery('');
  }, []);
  const searchItemValue = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('pt-BR');
    const filtered = (lista ?? []).filter((task) => {
      const matchesPriority =
        selectedPriority === 'todas' ||
        selectedPriority === '' ||
        task.prioridadeTarefa === selectedPriority;
      const matchesStatus = selectedStatus === '' || task.statusTarefa === selectedStatus;
      const matchesTag = selectedTag === '' || task.tags?.includes(selectedTag);
      const searchable = [task.titulo, ...(task.tags ?? [])]
        .join(' ')
        .toLocaleLowerCase('pt-BR');
      const matchesSearch = query === '' || searchable.includes(query);
      return matchesPriority && matchesStatus && matchesTag && matchesSearch;
    });
    return [...filtered].sort((a, b) => {
      if (sortBy === 'titulo') return a.titulo.localeCompare(b.titulo, 'pt-BR');
      if (sortBy === 'prioridade') {
        return (priorityWeight[a.prioridadeTarefa] ?? 3) - (priorityWeight[b.prioridadeTarefa] ?? 3);
      }
      return new Date(b.dataCriacao).getTime() - new Date(a.dataCriacao).getTime();
    });
  }, [lista, searchQuery, selectedPriority, selectedStatus, selectedTag, sortBy]);
  const hasActiveFilters =
    selectedPriority !== 'todas' || selectedStatus !== '' || selectedTag !== '' || searchQuery.trim() !== '';
  return (
    <FilterContext.Provider
      value={{
        selectedPriority,
        setSelectedPriority,
        selectedStatus,
        setSelectedStatus,
        selectedTag,
        setSelectedTag,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        groupBy,
        setGroupBy,
        clearFilters,
        hasActiveFilters,
        searchItemValue,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};
