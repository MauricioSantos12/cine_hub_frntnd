import { useEffect, useState } from "react";
import { Stack, Heading, Spinner } from "@chakra-ui/react";
import Main from "../components/Main";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const BestFilms = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchTopRatedMovies = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${BASE_URL}/movie/top_rated`, {
                headers: {
                    Authorization: `Bearer ${import.meta.env.VITE_APP_ACCESS_TOKEN}`,
                    'Content-Type': 'application/json;charset=utf-8'
                }
            });
            const data = await res.json();
            setMovies(data.results || []);
        } catch (error) {
            console.error("Error fetching top-rated movies:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTopRatedMovies();
    }, []);

    return (
        <Stack gap={6} p={6}>
            <Heading fontSize={{ base: '2rem', md: '5rem' }} textAlign="center">Best Rated Films</Heading>
            {loading ? (
                <Stack align="center" py={10}>
                    <Spinner size="xl" />
                </Stack>
            ) : (
                <Main movies={movies} searchTerm="Top Rated" />
            )}
        </Stack>
    );
};

export default BestFilms;
