export interface FilterOptionsItem {
  label: string;
  value: string;
  count?: number;
}
export interface FilterGroupsProp {
  legend: string;
  option: FilterOptionsItem[];
  selected: string;
  onChange: (value: string) => void;
  type?: 'radio' | 'checkbox';
}
