function MovieCard({ title, year, genre, onRemove}) {
    return (
        <div className="bg-white rounded-lg shadow-md p-4 hover:scale-105 transition-all duration-300">
            <h2 className="text-lg font-bold ">{title}</h2>
            <p className="text-gray-600">Year: {year}</p>
            <p className="text-gray-600 mb-2">Genre: {genre}</p>

            <button onClick={onRemove} className="border border-red-300 text-pink-500 px-3 py-1 rounded hover:bg-pink-400 hover:text-white">Remove</button>
        </div>
    )
}

export default MovieCard;