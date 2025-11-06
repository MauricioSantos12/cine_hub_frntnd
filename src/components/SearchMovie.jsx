import { Button, Heading, Input, Stack, Text } from '@chakra-ui/react'
import React from 'react'

const SearchMovie = ({ searchTerm, setSearchTerm, fetchMovies }) => {
    return (
        <Stack flexDir={'column'} justifyContent={'flex-start'} alignItems={'flex-start'} w={'100%'}>
            <Heading fontSize={{ base: '1rem', md: '3rem' }} color={"white"} display={'flex'} flexDir={'column'} justifyContent={'center'} alignItems={'center'}
            >All Movies
            </Heading>
            <Text color={'#c2b8a3'} fontSize={'2xl'} textAlign={'left'}>Browse our complete collection</Text>
            <Stack flexDir={{ base: 'column', md: 'row' }} alignItems={{ base: 'flex-start', md: 'center' }} justifyContent={{ base: 'flex-start', md: 'center' }} gap={4}>
                <Input
                    minW={{
                        base: '80%',
                        md: '400px'
                    }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search"
                    border={'1px solid gray'}
                    color={'white'}
                    borderRadius={6}
                />
                <Button color={'#0f131a'} bgColor={'#f5c73d'} p={6} borderRadius={6}
                    fontSize={'lg'}
                    _hover={{
                        bgColor: '#f5c73de6',
                        color: '#0f131a'
                    }}
                    onClick={() => fetchMovies(searchTerm)}>Search</Button>
            </Stack>

        </Stack>
    )
}

export default SearchMovie