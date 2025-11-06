import { Image, Stack, Text } from "@chakra-ui/react";
import React from "react";
import { useNavigate } from "react-router-dom";

const Main = ({ movies, searchTerm }) => {
    const navigate = useNavigate();
    return (
        <Stack justifyContent={"center"} alignItems={"flex-start"} gap={4}>
            {searchTerm && movies && movies.length === 0 && searchTerm !== "" && (
                <Text fontSize={"2xl"}>No movies found for "{searchTerm}"</Text>
            )}

            <Stack
                flexDir={"row"}
                flexWrap={"wrap"}
                justifyContent={{ base: "center", md: "space-around" }}
                alignItems={"center"}
                gap={2}
                mt={4}
            >
                {movies &&
                    movies.length > 0 &&
                    movies.map((movie) => {
                        if (!movie) return null;
                        const imageUrl = movie.poster_path
                            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                            : "https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png";

                        return (
                            <Stack
                                key={movie.id}
                                alignItems={"center"}
                                justifyContent={"center"}
                                borderRadius={10}
                                cursor={"pointer"}
                                w={{ base: '100%', md: '400px' }}
                                p={2}
                                onClick={() => navigate(`/movie/${movie.id}`)}
                                position={'relative'}
                                _hover={{
                                    "& > img": {
                                        filter: 'brightness(50%)'
                                    },
                                    "& #hoverText": {
                                        display: 'block',
                                        transition: 'all 2s ease-in-out'
                                    },
                                }}
                            >
                                <Image
                                    src={imageUrl}
                                    alt={movie.title}
                                    width={"100%"}
                                    h={{ base: 'auto', md: '600px' }}
                                    borderRadius={10}
                                    objectFit={"cover"}
                                />
                                <Stack position={'absolute'} bottom={'20px'} left={'20px'} right={'20px'} display={'none'} id='hoverText'>
                                    <Text fontSize={"3xl"} fontWeight={"bold"} textAlign={"left"}>
                                        {movie.title}
                                    </Text>
                                    <Text fontSize={"2xl"} textAlign={"left"}>
                                        {movie.release_date
                                            ? movie.release_date.split("-")[0]
                                            : "N/A"}
                                    </Text>
                                </Stack>
                            </Stack>
                        );
                    })}
            </Stack>
        </Stack >
    );
};

export default Main;
