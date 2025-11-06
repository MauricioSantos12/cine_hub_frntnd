import React, { useEffect, useState } from 'react'
import SearchMovie from '../components/SearchMovie'
import Main from '../components/Main'

const Movies = () => {
    const [movies, setMovies] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetchMovies(searchTerm);
    }, []);

    const fetchMovies = async (title) => {
        fetch(`https://api.themoviedb.org/3/search/movie?query=${title}`, {
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_APP_ACCESS_TOKEN}`,
                'Content-Type': 'application/json;charset=utf-8'
            }
        })
            .then(res => res.json())
            .then(data => {
                setMovies(data.results)
            })
            .catch(err => console.error(err));
    };
    return (
        <>
            <SearchMovie searchTerm={searchTerm} setSearchTerm={setSearchTerm} fetchMovies={fetchMovies} />
            <Main movies={movies} searchTerm={searchTerm} />
        </>
    )
}

export default Movies