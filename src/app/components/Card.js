
import Link from "next/link";

export default function Card({ movie }) {
  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-200">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-80 object-cover"
      />
      <div className="p-4">
        <h2 className="text-white font-bold text-lg mb-2">{movie.title}</h2>
        <Link
          href={`/movie/${movie.id}`}
          className="text-blue-400 hover:underline"
        >
          Ver detalles
        </Link>
      </div>
    </div>
  );
}
