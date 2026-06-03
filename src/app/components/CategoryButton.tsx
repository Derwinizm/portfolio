interface CategoryButtonProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
}

export function CategoryButton({ label, isSelected, onClick }: CategoryButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        aspect-square rounded-lg p-6 flex items-center justify-center text-center
        transition-all duration-300 hover:scale-105
        ${
          isSelected
            ? 'bg-black text-white shadow-xl'
            : 'bg-white text-gray-900 shadow-md hover:shadow-lg'
        }
      `}
    >
      <span className="text-sm font-medium leading-tight">{label}</span>
    </button>
  );
}
