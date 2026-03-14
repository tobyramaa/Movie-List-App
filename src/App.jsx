import { useState } from "react";
import MovieCard  from "./components/Moviecard";

function App() {
  const [movies, setMovies] = useState([
    { 
      id : 1,
      title: "La La Land",
      year: 2016,
      genre: "Musical"
    },

    {
      id: 2,
      title: "The Dark Knight",
      year: 2008,
      genre: "Action"
    },

    {
      id: 3,
      title:"Whiplash",
      year: 2014,
      genre: "Drama"

    },
    {
      id: 4,
      title: "Titanic",
      year: 1997,
      genre: "Romance"
    }, 

    {
      id: 5,
      title: "Avengers: Endgame",
      year: 1999,
      genre: "Sci-Fi"
    },

    {
      id: 6,
      title: "The Matrix",
      year: 1999,
      genre: "Sci-Fi"
    },

    {
      id:7, 
      title: "Joker",
      year: 2019,
      genre: "Thriller"
    },
    {
      id:8, 
      title: "Parasite",
      year: 2019,
      genre: "Thriller"
    },

    {
      id: 9,
      title: "Gladiator",
      year: 2000,
      genre: "Action"
    },

    {
      id: 10,
      title: "The Shawshank Redemption",
      year: 1994,
      genre: "Drama"
    },
    {
      id:11, 
      title: "Spider-Man: No way Home",
      year: 2021,
      genre: "Action"
    },
    {
      id:12, 
      title: "Doctor Strange",
      year: 2016,
      genre: "Fantasy"
    }


  ]);


  const[search, setSearch] = useState("");

  function removeMovie(id) {
    setMovies(movies.filter(movie => movie.id !== id));

  }

  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(search.toLowerCase()) ||
    movie.genre.toLowerCase().includes(search.toLowerCase())
  );

  return(
    <div className="min-h-screen bg-fuchsia-100 p-10">
      <h1 className="text-3xl font-bold text-center mb-6">
        Movie List App
      </h1>

      <div className="flex justify-center mb-6">
        <input type="text" placeholder="Search by title or genre..." className="border p-2 rounded w-80"
        onChange={(e) => setSearch(e.target.value)} />
      </div>

      <p className="text-center mb-6 font-medium">
        Total Movies: {movies.reduce((count) => count + 1, 0)}
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} title={movie.title} year={movie.year} genre={movie.genre} onRemove={() => removeMovie(movie.id)}/>
        ))}
      </div>



      <p></p>
    </div>
  )
}

export default App;