interface CartItem {
  name: string;
  price: number;
  type: 'product' | 'addon';
  quantity?: number;
}

interface CartProps {
  items: CartItem[];
  total: number;
}

export default function Cart({ items, total }: CartProps) {
  if (items.length === 0) {
    return (
      <div className="bg-red-50 rounded-2xl p-6 shadow-lg shadow-red-600/25 min-h-36 select-none">
        <p className="italic text-red-900 font-semibold text-lg text-center py-10">
          Nenhum item selecionado.
        </p>
      </div>
    );
  }

  const product = items.find(item => item.type === 'product');
  const addons = items.filter(item => item.type === 'addon');

  return (
    <div className="bg-red-50 rounded-2xl p-6 shadow-lg shadow-red-600/25 min-h-36 select-none">
      {product && (
        <div className="font-semibold text-lg text-red-800 border-b border-red-600 pb-2.5 mb-2.5">
          {product.name} {product.quantity && product.quantity > 1 ? `(x${product.quantity})` : ''} - R${product.price.toFixed(2).replace('.', ',')}
        </div>
      )}
      
      {addons.length > 0 && (
        <>
          <div className="mt-2 font-semibold text-red-800">Adicionais:</div>
          <ul className="list-disc list-inside text-red-700 mt-1">
            {addons.map((addon, index) => (
              <li key={index}>
                {addon.name} (+R${addon.price.toFixed(2).replace('.', ',')})
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="font-bold text-2xl mt-5 text-red-900 text-right select-text">
        Total: R${total.toFixed(2).replace('.', ',')}
      </div>
    </div>
  );
}
