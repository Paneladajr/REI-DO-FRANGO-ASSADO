import { useState } from 'react';
import Header from '@/react-app/components/Header';
import ProductCard from '@/react-app/components/ProductCard';
import AddonCheckbox from '@/react-app/components/AddonCheckbox';
import Cart from '@/react-app/components/Cart';
import OrderForm from '@/react-app/components/OrderForm';
import Footer from '@/react-app/components/Footer';
import { useGoogleFonts } from '@/react-app/hooks/useGoogleFonts';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  stock: number;
}

interface Addon {
  id: string;
  name: string;
  price: number;
}

interface CartItem {
  name: string;
  price: number;
  type: 'product' | 'addon';
  quantity?: number;
}

const products: Product[] = [
  {
    id: 'frango-inteiro',
    name: 'Frango Inteiro',
    price: 50,
    image: 'https://mocha-cdn.com/01995ed6-c68a-73d8-8ba1-4216619fe2d1/frango1.jpg',
    stock: 10
  },
  {
    id: 'meia-banda',
    name: 'Meia Banda Frango',
    price: 25,
    image: 'https://mocha-cdn.com/01995ed6-c68a-73d8-8ba1-4216619fe2d1/frango2.jpg',
    stock: 15
  }
];

const addons: Addon[] = [
  { id: 'farofa', name: 'Farofa', price: 5 },
  { id: 'batata', name: 'Batata', price: 5 }
];

export default function Home() {
  useGoogleFonts();
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productQuantity, setProductQuantity] = useState<number>(1);
  const [selectedAddons, setSelectedAddons] = useState<Map<string, Addon>>(new Map());

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setProductQuantity(1);
  };

  const handleAddonToggle = (addon: Addon, checked: boolean) => {
    const newAddons = new Map(selectedAddons);
    if (checked) {
      newAddons.set(addon.id, addon);
    } else {
      newAddons.delete(addon.id);
    }
    setSelectedAddons(newAddons);
  };

  const cartItems: CartItem[] = [
    ...(selectedProduct ? [{ name: selectedProduct.name, price: selectedProduct.price * productQuantity, type: 'product' as const, quantity: productQuantity }] : []),
    ...Array.from(selectedAddons.values()).map(addon => ({ name: addon.name, price: addon.price, type: 'addon' as const }))
  ];

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleOrderSubmit = () => {
    // Reset form after successful submission
    setSelectedProduct(null);
    setProductQuantity(1);
    setSelectedAddons(new Map());
  };

  return (
    <div className="font-poppins bg-gradient-to-br from-red-50 to-red-600 min-h-screen text-gray-800 antialiased pt-18">
      <Header />
      
      <main className="max-w-4xl mx-auto mb-25 bg-white rounded-3xl shadow-xl shadow-red-600/30 px-7 py-8 pb-12 mt-6 mx-4">
        <section className="bg-red-50 border-l-8 border-red-600 px-6 py-5 my-10 rounded-2xl text-red-900 italic font-semibold leading-relaxed select-none shadow-md shadow-red-600/20">
          Nosso trono é construído com qualidade.
        </section>

        <section>
          <h2 className="font-bold text-3xl text-red-800 mb-6 select-none">
            Escolha seu Frango
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {products.map(product => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                stock={product.stock}
                isSelected={selectedProduct?.id === product.id}
                onClick={() => handleProductSelect(product)}
              />
            ))}
          </div>
          
          {selectedProduct && (
            <div className="mt-8 bg-red-50 rounded-2xl p-6 shadow-lg shadow-red-600/25">
              <h3 className="font-bold text-xl text-red-800 mb-4 select-none">
                Quantidade de {selectedProduct.name}
              </h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setProductQuantity(Math.max(1, productQuantity - 1))}
                  className="w-10 h-10 bg-red-600 text-white font-bold text-xl rounded-full hover:bg-red-800 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-800 focus:ring-offset-2"
                  aria-label="Diminuir quantidade"
                >
                  -
                </button>
                <span className="font-bold text-2xl text-red-800 min-w-16 text-center select-none">
                  {productQuantity}
                </span>
                <button
                  onClick={() => setProductQuantity(Math.min(selectedProduct.stock, productQuantity + 1))}
                  disabled={productQuantity >= selectedProduct.stock}
                  className="w-10 h-10 bg-red-600 text-white font-bold text-xl rounded-full hover:bg-red-800 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-800 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  aria-label="Aumentar quantidade"
                >
                  +
                </button>
                <span className="text-red-700 font-medium ml-4 select-none">
                  (Disponível: {selectedProduct.stock})
                </span>
              </div>
            </div>
          )}
        </section>

        <section className="mt-10">
          <h2 className="font-bold text-3xl text-red-800 mb-6 select-none">
            Adicionais (R$5,00 cada)
          </h2>
          <div className="flex gap-6 flex-wrap">
            {addons.map(addon => (
              <AddonCheckbox
                key={addon.id}
                name={addon.name}
                price={addon.price}
                isChecked={selectedAddons.has(addon.id)}
                onChange={(checked) => handleAddonToggle(addon, checked)}
              />
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-bold text-3xl text-red-800 mb-6 select-none">
            Resumo do Pedido
          </h2>
          <Cart items={cartItems} total={total} />
        </section>

        <section className="mt-10">
          <h2 className="font-bold text-3xl text-red-800 mb-6 select-none">
            Informações do Cliente
          </h2>
          <OrderForm cartItems={cartItems} total={total} onSubmit={handleOrderSubmit} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
