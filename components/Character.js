
import Image from 'next/image';

export default function Character({ id, name, species, image }) {
  return (
    <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl shadow-green-900/30 max-w-md w-full transition-transform hover:scale-105">
      <div className="relative w-full h-80">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
          priority={id <= 10} 
        />
      </div>

      
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-3 text-green-300">{name}</h2>
        <p className="text-lg text-gray-300">
          <span className="font-semibold text-white">Species:</span> {species}
        </p>
      </div>
    </div>
  );
}