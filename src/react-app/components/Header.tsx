export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 h-18 bg-red-600 flex items-center justify-center gap-3 shadow-lg shadow-red-600/60 z-50">
      <img
        src="https://mocha-cdn.com/01995ed6-c68a-73d8-8ba1-4216619fe2d1/principal2.jpeg"
        alt="Rei Do Frango Assado"
        className="w-10 h-10 rounded-full border-2 border-white shadow-md shadow-white/60"
      />
      <h1 className="text-white font-bold text-2xl select-none drop-shadow-md">
        Rei Do Frango Assado
      </h1>
    </header>
  );
}
