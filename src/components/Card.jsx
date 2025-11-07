import { Heading, Stack, Text } from '@chakra-ui/react'
import React from 'react'
import UniIcon from '../utils/UniIcon'

const Card = ({ icon, title, text, i }) => {
    return (
        <Stack flexDir={'column'} justifyContent={'center'} alignItems={'center'} maxW={{ base: '100%', md: '400px' }} w={'100%'} gap={6} p={6} borderRadius={12} bgColor={'#181d25'} border={'1px solid #272c35'} boxShadow={'lg'}
            _hover={{
                borderColor: '#f5c73de6',
                transition: 'all 0.2s ease-in-out'
            }}
            position={'relative'}
        >
            <Stack position={'absolute'} left={'20px'} top={'20px'} bgColor={i % 2 === 0 ? '#f5c73d1a' : '#3399cc1a'} p={4} borderRadius={12}>
                <UniIcon icon={icon} size={'36px'} color={i % 2 === 0 ? '#f5c73d' : '#3399cc'} />
            </Stack>

            <Heading fontSize={'2xl'} color={'white'} textAlign={'center'} mt={20}>{title}</Heading>
            <Text color={'#c2b8a3'} textAlign={'center'} fontSize={'xl'}>{text}</Text>
        </Stack>
    )
}

export default Card