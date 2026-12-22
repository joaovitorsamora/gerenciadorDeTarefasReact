import { Option } from './Filter.styles';
interface Prop {
  type: 'radio' | 'checkbox';
  name: string;
  value: string;
  checked: boolean;
  label: string;
  count?: number;
  onChange: (value: string) => void;
}
export const FilterOption = ({ type, name, label, value, checked, count, onChange }: Prop) => (
  <Option $checked={checked}>
    <input
      type={type}
      name={name}
      value={value}
      onChange={() => onChange(value)}
      checked={checked}
    />
    <span>{label}</span>
    {typeof count === 'number' && <span className="count">{count}</span>}
  </Option>
);
