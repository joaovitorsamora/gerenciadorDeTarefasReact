import { useMemo } from 'react';
import { useFilter } from '../../components/index';
import { useTasks } from '../context/useTasks';
import {
  ClearButton,
  EmptyTags,
  FilterHead,
  FilterWrapper,
  Group,
  Legend,
  Subtitle,
  TagButton,
  TagList,
  Title,
} from './Filter.styles';
import { FilterGroup } from './FilterGroup';
export const Filter = () => {
  const { lista } = useTasks();
  const {
    selectedPriority,
    setSelectedPriority,
    selectedStatus,
    setSelectedStatus,
    selectedTag,
    setSelectedTag,
    clearFilters,
    hasActiveFilters,
  } = useFilter();
  const counts = useMemo(
    () => ({
      total: lista.length,
      aberta: lista.filter((task) => task.statusTarefa === 'aberta').length,
      concluida: lista.filter((task) => task.statusTarefa === 'concluida').length,
      alta: lista.filter((task) => task.prioridadeTarefa === 'alta').length,
      media: lista.filter((task) => task.prioridadeTarefa === 'media').length,
      baixa: lista.filter((task) => task.prioridadeTarefa === 'baixa').length,
    }),
    [lista]
  );
  const uniqueTags = useMemo(
    () => [...new Set(lista.flatMap((task) => task.tags ?? []))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
    [lista]
  );
  return (
    <FilterWrapper id="filtros" aria-labelledby="filtros-title">
      <FilterHead>
        <div>
          <Title id="filtros-title">Filtros</Title>
          <Subtitle>Refine a lista sem perder o contexto.</Subtitle>
        </div>
        <ClearButton type="button" onClick={clearFilters} disabled={!hasActiveFilters}>
          Limpar
        </ClearButton>
      </FilterHead>
      <FilterGroup
        legend="Status"
        option={[
          { label: 'Todas', value: '', count: counts.total },
          { label: 'Abertas', value: 'aberta', count: counts.aberta },
          { label: 'Concluídas', value: 'concluida', count: counts.concluida },
        ]}
        selected={selectedStatus}
        onChange={setSelectedStatus}
      />
      <FilterGroup
        legend="Prioridade"
        option={[
          { label: 'Todas', value: 'todas', count: counts.total },
          { label: 'Alta', value: 'alta', count: counts.alta },
          { label: 'Média', value: 'media', count: counts.media },
          { label: 'Baixa', value: 'baixa', count: counts.baixa },
        ]}
        selected={selectedPriority}
        onChange={setSelectedPriority}
      />
      <Group as="div">
        <Legend as="h3">Tags</Legend>
        {uniqueTags.length > 0 ? (
          <TagList>
            {uniqueTags.map((tag) => (
              <TagButton
                key={tag}
                type="button"
                $active={selectedTag === tag}
                aria-pressed={selectedTag === tag}
                onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
              >
                {tag}
              </TagButton>
            ))}
          </TagList>
        ) : (
          <EmptyTags>Nenhuma tag nas tarefas atuais.</EmptyTags>
        )}
      </Group>
    </FilterWrapper>
  );
};
