interface AddonCheckboxProps {
  name: string;
  price: number;
  isChecked: boolean;
  onChange: (checked: boolean) => void;
}

export default function AddonCheckbox({ name, price, isChecked, onChange }: AddonCheckboxProps) {
  return (
    <label className="flex items-center gap-3 cursor-pointer select-none font-semibold text-lg text-red-800 bg-red-50 px-5 py-3 rounded-2xl shadow-md shadow-red-600/15 transition-all duration-300 hover:bg-red-600 hover:text-white hover:shadow-lg hover:shadow-red-600/40 flex-1 min-w-36 max-w-56">
      <input
        type="checkbox"
        className="w-5 h-5 accent-red-600 cursor-pointer flex-shrink-0 transition-transform duration-200 hover:scale-110"
        checked={isChecked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{name} (+R${price.toFixed(2).replace('.', ',')})</span>
    </label>
  );
}
