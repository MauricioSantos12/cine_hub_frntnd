import { useEffect, useState } from "react";
import {
    Button,
    Stack,
    Wrap,
    WrapItem,
    Heading,
    Spinner,
} from "@chakra-ui/react";
import Main from "../components/Main";

const BASE_URL = "https://api.themoviedb.org/3";

const Genres = () => {
    const [genres, setGenres] = useState([]);
    const [selectedGenre, setSelectedGenre] = useState(null);
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch available genres
    useEffect(() => {
        const fetchGenres = async () => {
            try {
                const res = await fetch(`${BASE_URL}/genre/movie/list`, {
                    headers: {
                        Authorization: `Bearer ${import.meta.env.VITE_APP_ACCESS_TOKEN}`,
                        'Content-Type': 'application/json;charset=utf-8'
                    }
                });
                const data = await res.json();
                setGenres(data.genres || []);
            } catch (error) {
                console.error(error);
            }
        };
        fetchGenres();
    }, []);

    // Fetch movies by selected genre
    const fetchMoviesByGenre = async (genreId) => {
        setLoading(true);
        try {
            const res = await fetch(
                `${BASE_URL}/discover/movie?with_genres=${genreId}`, {
                headers: {
                    Authorization: `Bearer ${import.meta.env.VITE_APP_ACCESS_TOKEN}`,
                    'Content-Type': 'application/json;charset=utf-8'
                }
            }
            );
            const data = await res.json();
            setMovies(data.results || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // Handle button click
    const handleGenreClick = (genre) => {
        setSelectedGenre(genre);
        fetchMoviesByGenre(genre.id);
    };

    return (
        <Stack gap={6} p={6}>
            <Heading textAlign="center">Browse by Genre</Heading>

            {/* GENRE BUTTONS */}
            <Wrap justify="center" spacing={3}>
                {genres.map((genre) => (
                    <WrapItem key={genre.id}>
                        <Button
                            p={8} borderRadius={8}
                            fontSize={'2xl'}
                            bgColor={selectedGenre?.id === genre.id ? '#f5c73d' : 'transparent'}
                            color={selectedGenre?.id === genre.id ? '#0f131a' : 'white'}
                            border={selectedGenre?.id === genre.id ? '1px solid #f5c73d' : '1px solid white'}
                            _hover={{
                                bgColor: '#f5c73d',
                                color: '#0f131a',
                                borderColor: '#f5c73d'
                            }}
                            colorScheme="teal"
                            onClick={() => handleGenreClick(genre)}
                        >
                            {genre.name}
                        </Button>
                    </WrapItem>
                ))}
            </Wrap>

            {/* MOVIES GRID */}
            {loading ? (
                <Stack align="center" py={10}>
                    <Spinner size="xl" />
                </Stack>
            ) : (
                <Main movies={movies} searchTerm={selectedGenre?.name || ""} />
            )}
        </Stack>
    );
};

export default Genres;
