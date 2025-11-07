import { Button, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import UniIcon from "../utils/UniIcon";

function App() {
    const navigate = useNavigate();
    const cards = [
        {
            icon: 'UilFilm',
            title: 'Vast Collection',
            text: 'Access hundreds of movies across all genres and eras'
        },
        {
            icon: 'UilAirplay',
            title: 'Curated Categories',
            text: 'Find movies organized by genre, mood, and popularity'
        },
        {
            icon: 'UilFilm',
            title: 'Detailed Info',
            text: 'Get comprehensive information about cast, crew, and more'
        }
    ]
    return (
        <Container maxW={"container.xl"}>
            <Stack flexDir={'column'} justifyContent={'center'} alignItems={'center'} w={'100%'} gap={12}>
                <Button color={'#f5c73d'} bgColor={'#f5c73d1a'} borderColor={'#f5c73d'} borderRadius={8}
                    fontSize={'2xl'}
                    p={6}
                    _hover={{
                        bgColor: '#f5c73d1a',
                        color: '#f5c73d',
                        borderColor: '#f5c73d'
                    }}
                >
                    <UniIcon icon='UilEstate' size={'32px'} color='#f5c73d' mr={2} />

                    Welcome to CineHub</Button>
                <Heading fontSize={{ base: '2rem', md: '5rem' }} color={"white"} display={'flex'} flexDir={'column'} justifyContent={'center'} alignItems={'center'}
                >Your Gateway to
                    <Text color='#f5c73d' > Cinematic Excellence</Text></Heading>
                <Text color={'#c2b8a3'} fontSize={'2xl'} textAlign={'left'} maxW={800} margin={'0 auto'}>Discover, explore, and immerse yourself in a world of incredible movies. From timeless classics to the latest blockbusters, find your next favorite film.</Text>
                <Stack flexDir={{ base: 'column', md: 'row' }} justifyContent={'center'} alignItems={'center'} gap={6}>
                    <Button color={'#0f131a'} bgColor={'#f5c73d'} p={8} borderRadius={8}
                        fontSize={'2xl'}
                        _hover={{
                            bgColor: '#f5c73de6',
                            color: '#0f131a'
                        }}
                        leftIcon={<UniIcon icon='UilFilm' size={'32px'} color='#0f131a' />} onClick={() => navigate('/movies')}> Browse Movies</Button>
                    <Button p={8} borderRadius={8}
                        fontSize={'2xl'}
                        bgColor={'transparent'}
                        color={'white'}
                        border={'1px solid white'}
                        _hover={{
                            bgColor: '#f5c73d',
                            color: '#0f131a',
                            borderColor: '#f5c73d'
                        }}
                        onClick={() => navigate('/genres')}
                    >Explore categories</Button>

                </Stack>

                <Stack flexDir={'row'} flexWrap={'wrap'} justifyContent={'center'} alignItems={'stretch'} gap={3}>
                    {
                        cards.map((card, i) => {
                            return (
                                <Card icon={card.icon} title={card.title} text={card.text} i={i} />
                            )
                        })
                    }

                </Stack>

            </Stack>

        </Container>
    );
}

export default App;
