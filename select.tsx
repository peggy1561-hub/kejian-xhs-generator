import * as React from 'react';

type SelectContextType = {
  value?: string;
  onValueChange?: (value: string) => void;
};

const SelectContext = React.createContext<SelectContextType>({});

export function Select({ value, onValueChange, children }: { value?: string; onValueChange?: (value: string) => void; children: React.ReactNode; }) {
  return <SelectContext.Provider value={{ value, onValueChange }}>{children}</SelectContext.Provider>;
}

export function SelectTrigger({ className = '', children }: { className?: string; children?: React.ReactNode }) {
  return <div className={className}>{children}</div>;
}

export function SelectValue() {
  return null;
}

export function SelectContent({ children }: { children: React.ReactNode }) {
  const { value, onValueChange } = React.useContext(SelectContext);
  const options = React.Children.toArray(children)
    .filter(Boolean)
    .map((child) => child as React.ReactElement<{ value: string; children: React.ReactNode }>);

  return (
    <select
      value={value}
      onChange={(e) => onValueChange?.(e.target.value)}
      className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-slate-200"
    >
      {options.map((option) => (
        <option key={option.props.value} value={option.props.value}>
          {option.props.children}
        </option>
      ))}
    </select>
  );
}

export function SelectItem({ children }: { value: string; children: React.ReactNode }) {
  return <>{children}</>;
}
