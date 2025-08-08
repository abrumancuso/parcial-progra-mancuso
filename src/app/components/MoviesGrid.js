import Card from "@/app/components/Card";

export default function MoviesGrid({ movies, loading }) {
  if (loading) {
    return (
      <div className="text-center text-lg py-10 text-white">
        Cargando películas...
      </div>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-8 px-6 py-8">
      {movies.map((movie) => (
        <div key={movie.id} className="w-60">
          <Card movie={movie} />
        </div>
      ))}
    </div>
  );
}