import { createContext } from 'react';
import type { TaskListProps } from './TaskContext';
export type SortOption = 'data' | 'prioridade' | 'titulo';
export type GroupOption = 'nenhum' | 'status' | 'prioridade';
interface FilterContextProps {
  selectedPriority: string;
  setSelectedPriority: (priority: string) => void;
  selectedStatus: string;
  setSelectedStatus: (status: string) => void;
  selectedTag: string;
  setSelectedTag: (tag: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  groupBy: GroupOption;
  setGroupBy: (group: GroupOption) => void;
  clearFilters: () => void;
  hasActiveFilters: boolean;
  searchItemValue: TaskListProps[];
}
export const FilterContext = createContext<FilterContextProps | undefined>(undefined);
