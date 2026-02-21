import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-gray-900 border-b border-green-800 sticky top-0 z-10 shadow-md">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link 
          href="/" 
          className="text-2xl font-bold text-green-400 hover:text-green-300 transition"
        >
          Rick & Morty Explorer
        </Link>

      
        <div className="space-x-8 text-lg">
          <Link 
            href="/" 
            className="text-gray-300 hover:text-green-400 transition"
          >
            Home
          </Link>
          
          <Link 
            href="/characters" 
            className="text-gray-300 hover:text-green-400 transition"
          >
            Characters
          </Link>
        </div>
      </nav>
    </header>
  );
}