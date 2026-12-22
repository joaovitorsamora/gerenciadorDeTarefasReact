import { CheckGroup, Group, Legend } from './Filter.styles';
import type { FilterGroupsProp } from './Filter.types';
import { FilterOption } from './FilterOption';
export const FilterGroup = ({ legend, type = 'radio', option, selected, onChange }: FilterGroupsProp) => (
  <Group>
    <Legend>{legend}</Legend>
    <CheckGroup>
      {option.map((opt) => (
        <FilterOption
          key={opt.value || 'todos'}
          label={opt.label}
          count={opt.count}
          name={legend}
          type={type}
          value={opt.value}
          checked={selected === opt.value}
          onChange={onChange}
        />
      ))}
    </CheckGroup>
  </Group>
);
