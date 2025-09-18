interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  stock: number;
  isSelected: boolean;
  onClick: () => void;
}

export default function ProductCard({ name, price, image, stock, isSelected, onClick }: ProductCardProps) {
  return (
    <div
      className={`
        rounded-2xl overflow-hidden transition-all duration-300 ease-in-out
        flex flex-col items-center p-5 pb-6 select-none transform
        ${stock === 0 
          ? 'border-2 border-gray-300 bg-gray-100 cursor-not-allowed opacity-50'
          : isSelected 
            ? 'border-2 border-red-800 shadow-xl shadow-red-800/60 bg-gradient-to-br from-red-400 to-red-800 text-white -translate-y-1.5 cursor-pointer'
            : 'border-2 border-transparent shadow-md shadow-red-600/15 bg-white hover:shadow-lg hover:shadow-red-600/35 hover:-translate-y-1.5 hover:border-red-600 cursor-pointer'
        }
      `}
      onClick={stock > 0 ? onClick : undefined}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <img
        src={image}
        alt={name}
        className={`
          w-full max-h-40 object-cover rounded-2xl mb-4 shadow-md shadow-red-600/30 transition-all duration-300
          ${isSelected ? 'brightness-90' : ''}
        `}
      />
      <h3 className="font-bold text-xl mb-2 text-center">{name}</h3>
      <p className={`font-semibold text-lg mb-1 ${isSelected ? 'text-white' : 'text-red-600'}`}>
        R${price.toFixed(2).replace('.', ',')}
      </p>
      <p className={`font-medium text-sm ${isSelected ? 'text-red-100' : 'text-red-500'}`}>
        {stock > 0 ? `Disponível: ${stock}` : 'Esgotado'}
      </p>
    </div>
  );
}
