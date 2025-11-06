import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Stack, Image, Heading, Text, Grid, GridItem, Button, Box } from "@chakra-ui/react";
import UniIcon from "../utils/UniIcon";

const BASE_URL = "https://api.themoviedb.org/3";

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const res = await fetch(`${BASE_URL}/movie/${id}`, {
                    headers: {
                        Authorization: `Bearer ${import.meta.env.VITE_APP_ACCESS_TOKEN}`,
                        'Content-Type': 'application/json;charset=utf-8'
                    }
                });
                const data = await res.json();
                setMovie(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchMovie();
    }, [id]);
    const navigate = useNavigate();

    if (!movie) return <Text>Loading...</Text>;
    console.log({ movie })
    return (
        <Stack display={"flex"} flexDir={"column"} justifyContent={"center"} alignItems={"center"} w={"100%"}>
            <Stack top='100px' left={0} right={0} minH={'40vh'} position={"absolute"} bgImage={movie.backdrop_path && `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} zIndex={1} filter={'blur(4px) brightness(0.35)'}>
            </Stack>
            <Box w='100%' zIndex={2}>
                <Button p={4} borderRadius={4}
                    fontSize={'2xl'}
                    bgColor={'transparent'}
                    color={'white'}
                    border={'1px solid transparent'}
                    _hover={{
                        color: '#c2b8a3',
                        "& svg": { color: '#c2b8a3' }
                    }}
                    onClick={() => navigate('/movies')}
                    leftIcon={<UniIcon icon='UilArrowLeft' size={'32px'} color='white' _hover={{
                        color: '#c2b8a3'
                    }} />}
                >Back to Movies</Button>
            </Box>

            <Grid
                templateColumns={{ base: "1fr", md: "1fr 2fr" }}
                flex="1"
                h="auto"
                gap={10}
                p={4}
                zIndex={2}
            >
                <GridItem display="flex" alignItems={'center'} justifyContent={'center'} maxH={{ base: "650px", md: "800px" }} overflow={"hidden"}>
                    <Image
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        borderRadius={10}
                        objectFit={"cover"}
                    />
                </GridItem>
                <GridItem display="flex" flexDir={"column"} h={'auto'} p={4} gap={4} borderRadius={4} >
                    {
                        movie?.title && (
                            <Heading textAlign={"left"} fontSize={{ base: '1.7rem', md: '3rem' }}>{movie.title}</Heading>
                        )
                    }
                    {
                        movie?.overview && (
                            <Text textAlign='left' fontSize={{ base: '1.2rem', md: '1.7rem' }} color={'#c2b8a3'}>
                                {movie.overview}
                            </Text>
                        )
                    }

                    {
                        movie?.release_date && (
                            <Stack flexDir={'column'} justifyContent={'flex-start'} alignItems={'flex-start'} w={'100%'} gap={6} p={6} borderRadius={12} bgColor={'#181d25'} border={'1px solid #272c35'} boxShadow={'lg'}
                                _hover={{
                                    borderColor: '#f5c73de6',
                                    transition: 'all 0.2s ease-in-out'
                                }}
                                position={'relative'}
                            >

                                <Text fontSize="xl" fontWeight={"bold"}> Release Date</Text>
                                <Text fontSize="xl" fontWeight={"bold"}>{movie.release_date}</Text>
                            </Stack>

                        )
                    }
                    {
                        movie.vote_average && (
                            <Stack flexDir={'column'} justifyContent={'flex-start'} alignItems={'flex-start'} w={'100%'} gap={6} p={6} borderRadius={12} bgColor={'#181d25'} border={'1px solid #272c35'} boxShadow={'lg'}
                                _hover={{
                                    borderColor: '#f5c73de6',
                                    transition: 'all 0.2s ease-in-out'
                                }}
                                position={'relative'}
                            >
                                <Text fontSize="xl" fontWeight={"bold"}>Rating: </Text>
                                <Text fontSize="xl" fontWeight={"bold"}>⭐ {movie.vote_average}</Text>

                            </Stack>
                        )
                    }
                    {
                        movie?.genres && movie?.genres.length > 0 && (
                            <Stack flexDir={'column'} justifyContent={'flex-start'} alignItems={'flex-start'} w={'100%'} gap={6} p={6} borderRadius={12} bgColor={'#181d25'} border={'1px solid #272c35'} boxShadow={'lg'}
                                _hover={{
                                    borderColor: '#f5c73de6',
                                    transition: 'all 0.2s ease-in-out'
                                }}
                                position={'relative'}
                            >
                                <Text fontSize="xl" fontWeight={"bold"}>Genres:</Text>
                                <Stack flexDir={"row"} gap={2} flexWrap={"wrap"}>
                                    {movie.genres.map((genre) => (
                                        <Text bgColor={'whiteAlpha.400'} p={2} borderRadius={4} fontSize="xl" key={genre.id}>{genre.name}</Text>

                                    ))}
                                </Stack>
                            </Stack>
                        )
                    }

                </GridItem>
            </Grid>
        </Stack >

    );
};

export default MovieDetails;
