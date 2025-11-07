import { Stack, Text } from '@chakra-ui/react';
import React from 'react';

const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <Stack justifyContent={'center'} alignItems={'center'} flexDir={'row'} w={{ base: '95%', md: '99%' }} h='auto' py={2} boxShadow={'0px -1px 1px gray'} position={'absolute'} bottom={0}>
            <Text fontSize={'sm'}>Copyright &copy; {year}</Text>
        </Stack >
    )
}

export default Footer