import { useState, useEffect } from 'react';

interface CartItem {
  name: string;
  price: number;
  type: 'product' | 'addon';
  quantity?: number;
}

interface OrderFormProps {
  cartItems: CartItem[];
  total: number;
  onSubmit: () => void;
}

export default function OrderForm({ cartItems, total, onSubmit }: OrderFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: ''
  });
  const [isValid, setIsValid] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    const hasProduct = cartItems.some(item => item.type === 'product');
    const isFormComplete = !!(formData.name.trim() && formData.phone.trim() && formData.address.trim() && formData.paymentMethod.trim());
    setIsValid(hasProduct && isFormComplete);
  }, [cartItems, formData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    const product = cartItems.find(item => item.type === 'product');
    const addons = cartItems.filter(item => item.type === 'addon');

    let message = 'Olá, gostaria de fazer um pedido:\n\n';
    
    if (product) {
      const quantity = product.quantity || 1;
      const unitPrice = product.price / quantity;
      message += `Produto: ${product.name} ${quantity > 1 ? `(x${quantity})` : ''} - R$${product.price.toFixed(2).replace('.', ',')}\n`;
      if (quantity > 1) {
        message += `Preço unitário: R$${unitPrice.toFixed(2).replace('.', ',')}\n`;
      }
    }

    if (addons.length > 0) {
      message += 'Adicionais:\n';
      addons.forEach(addon => {
        message += `- ${addon.name} (+R$${addon.price.toFixed(2).replace('.', ',')})\n`;
      });
    }

    message += `\nTotal: R$${total.toFixed(2).replace('.', ',')}\n\n`;
    message += `Nome: ${formData.name}\n`;
    message += `Telefone: ${formData.phone}\n`;
    message += `Endereço: ${formData.address}\n`;
    message += `Forma de Pagamento: ${formData.paymentMethod}\n`;
    message += '\nAguardo confirmação!';

    const whatsappNumber = '5594984424868';
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
    
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 5000);
    onSubmit();
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div>
          <label htmlFor="name" className="block font-semibold text-red-800 mb-1 select-none">
            Nome:
          </label>
          <input
            type="text"
            id="name"
            required
            placeholder="Seu nome completo"
            className="w-full border-2 border-red-600 rounded-2xl px-4 py-3 text-base font-medium text-gray-800 transition-all duration-300 focus:outline-none focus:border-red-800 focus:shadow-lg focus:shadow-red-800/60 focus:ring-2 focus:ring-red-800/20"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            aria-label="Nome completo"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block font-semibold text-red-800 mb-1 select-none">
            Telefone:
          </label>
          <input
            type="tel"
            id="phone"
            required
            placeholder="(xx) xxxxx-xxxx"
            className="w-full border-2 border-red-600 rounded-2xl px-4 py-3 text-base font-medium text-gray-800 transition-all duration-300 focus:outline-none focus:border-red-800 focus:shadow-lg focus:shadow-red-800/60 focus:ring-2 focus:ring-red-800/20"
            value={formData.phone}
            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
            aria-label="Número de telefone"
          />
        </div>

        <div>
          <label htmlFor="address" className="block font-semibold text-red-800 mb-1 select-none">
            Endereço de Entrega:
          </label>
          <textarea
            id="address"
            required
            rows={3}
            placeholder="Rua, número, bairro, cidade, CEP"
            className="w-full border-2 border-red-600 rounded-2xl px-4 py-3 text-base font-medium text-gray-800 transition-all duration-300 focus:outline-none focus:border-red-800 focus:shadow-lg focus:shadow-red-800/60 focus:ring-2 focus:ring-red-800/20 resize-y min-h-16 max-h-32"
            value={formData.address}
            onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
            aria-label="Endereço completo de entrega"
          />
        </div>

        <div>
          <label htmlFor="paymentMethod" className="block font-semibold text-red-800 mb-1 select-none">
            Forma de Pagamento:
          </label>
          <select
            id="paymentMethod"
            required
            className="w-full border-2 border-red-600 rounded-2xl px-4 py-3 text-base font-medium text-gray-800 transition-all duration-300 focus:outline-none focus:border-red-800 focus:shadow-lg focus:shadow-red-800/60 bg-white cursor-pointer"
            value={formData.paymentMethod}
            onChange={(e) => setFormData(prev => ({ ...prev, paymentMethod: e.target.value }))}
          >
            <option value="" disabled className="text-gray-400">Selecione a forma de pagamento</option>
            <option value="Dinheiro">Dinheiro</option>
            <option value="PIX">PIX</option>
            <option value="Cartão de Débito">Cartão de Débito</option>
            <option value="Cartão de Crédito">Cartão de Crédito</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={!isValid}
          className={`
            font-bold text-xl rounded-3xl py-4 border-none cursor-pointer select-none
            transition-all duration-400 ease-in-out w-full max-w-96 self-center
            focus:outline-none focus:ring-4 focus:ring-red-800/50
            ${isValid 
              ? 'bg-gradient-to-r from-red-800 to-red-600 text-white shadow-lg shadow-red-800/60 hover:bg-gradient-to-r hover:from-red-600 hover:to-red-800 hover:scale-105 hover:shadow-xl hover:shadow-red-800/80'
              : 'bg-gray-400 text-gray-600 cursor-not-allowed'
            }
          `}
          aria-label="Finalizar pedido via WhatsApp"
        >
          {isValid ? 'Finalizar Pedido' : 'Preencha todos os campos'}
        </button>
      </form>

      {showConfirmation && (
        <div className="bg-green-100 border-2 border-green-500 text-green-800 px-6 py-4 rounded-2xl mt-6 font-bold text-center select-none shadow-lg shadow-green-500/40">
          Pedido finalizado! Foi enviado para o WhatsApp.
        </div>
      )}
    </>
  );
}
