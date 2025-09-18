export default function Footer() {
  return (
    <footer className="mt-10 text-center text-sm text-gray-600 select-none pb-5">
      <p>© 2024 Copotter Todos os direitos reservados.</p>
      <p className="mt-2">
        Contato:
        <a 
          href="tel:+5594984424868" 
          className="text-red-600 font-bold mx-2 transition-colors duration-300 hover:text-red-800 hover:underline"
        >
          +55 (94) 98442-4868
        </a>
        |
        <a
          href="https://wa.me/5594984424868"
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 font-bold mx-2 transition-colors duration-300 hover:text-red-800 hover:underline"
        >
          WhatsApp
        </a>
      </p>
      <p className="mt-2">
        Siga-nos nas redes sociais:
        <a 
          href="https://www.facebook.com/share/163yqBsGye/?mibextid=wwXIfr" 
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 font-bold mx-2 transition-colors duration-300 hover:text-red-800 hover:underline"
        >
          Facebook
        </a>
        |
        <a 
          href="https://www.instagram.com/reidofrangoassado94?igsh=aGVqaTdqNzJqb2Yw" 
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 font-bold mx-2 transition-colors duration-300 hover:text-red-800 hover:underline"
        >
          Instagram
        </a>
      </p>
    </footer>
  );
}
