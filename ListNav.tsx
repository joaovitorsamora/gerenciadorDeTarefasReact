import { CheckCircle2, CircleAlert, Layers3, ListTodo } from 'lucide-react';
import { useFilter } from '../context/useFilter';
import { useTasks } from '../context/useTasks';
import { Link, Lista, ListaItem, ListaNav } from './ListNav.styles';
export const ListNav = () => {
  const { lista } = useTasks();
  const {
    selectedPriority,
    selectedStatus,
    setSelectedPriority,
    setSelectedStatus,
    setSelectedTag,
  } = useFilter();
  const items = [
    {
      label: 'Todas',
      count: lista.length,
      icon: Layers3,
      active: selectedStatus === '' && selectedPriority === 'todas',
      action: () => {
        setSelectedStatus('');
        setSelectedPriority('todas');
        setSelectedTag('');
      },
    },
    {
      label: 'Abertas',
      count: lista.filter((task) => task.statusTarefa === 'aberta').length,
      icon: ListTodo,
      active: selectedStatus === 'aberta',
      action: () => setSelectedStatus('aberta'),
    },
    {
      label: 'Alta prioridade',
      count: lista.filter((task) => task.prioridadeTarefa === 'alta').length,
      icon: CircleAlert,
      active: selectedPriority === 'alta',
      action: () => setSelectedPriority('alta'),
    },
    {
      label: 'Concluídas',
      count: lista.filter((task) => task.statusTarefa === 'concluida').length,
      icon: CheckCircle2,
      active: selectedStatus === 'concluida',
      action: () => setSelectedStatus('concluida'),
    },
  ];
  return (
    <ListaNav aria-label="Visões rápidas de tarefas">
      <Lista>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <ListaItem key={item.label}>
              <Link type="button" $active={item.active} aria-pressed={item.active} onClick={item.action}>
                <span className="label">
                  <Icon aria-hidden="true" />
                  {item.label}
                </span>
                <span className="count">{item.count}</span>
              </Link>
            </ListaItem>
          );
        })}
      </Lista>
    </ListaNav>
  );
};
