import { Button, Image, Stack, Text, useDisclosure } from '@chakra-ui/react'
import React from 'react'
import UniIcon from '../utils/UniIcon'
import logo from '../assets/logo.png'
import { useNavigate } from 'react-router-dom'
import DrawerComponent from './DrawerComponent'

const Header = () => {
    const routes = [
        {
            name: 'Home',
            path: '/'
        },
        {
            name: 'Movies',
            path: '/movies'
        },
        {
            name: 'Genres',
            path: '/genres'
        },
        {
            name: 'Best Films',
            path: '/best-films'
        }
    ]
    const { isOpen, onOpen, onClose } = useDisclosure()
    const navigate = useNavigate();
    const routeSelectedBg = '#f5c73d';
    const nowRoute = window.location.pathname
    return (
        <Stack flexDir={'column'} justifyContent={'center'} alignItems={'center'} w={'100%'} gap={4}>
            <Stack w={'100%'} flexDir={'row'} justifyContent={'space-between'} alignItems={'center'} backgroundColor={'#181d2580'} p={4} px={{ base: 4, md: 9 }} borderBottom={'1px solid #fffcf5'} minH={'4rem'}>
                <Stack flexDir={'row'} justifyContent={'center'} alignItems={'center'} cursor={'pointer'} onClick={() => navigate('/')}>
                    <Image src={logo} alt="icon" width={'32px'} height={'32px'} />
                    <Text fontSize={'3xl'} fontWeight={'bold'} color={'#f5c73d'}>CineHub</Text>
                </Stack>
                <Stack display={{ base: 'none', md: 'flex' }} flexDir={'row'} justifyContent={'center'} alignItems={'center'} border={'1px solid #fffcf5'} borderRadius={8}>
                    {
                        routes.map(route => {
                            return (
                                <Button bg={nowRoute === route.path ? routeSelectedBg : 'transparent'}
                                    color={nowRoute === route.path ? '#0f131a' : '#c2b8a3'}
                                    p={6}
                                    borderRadius={8}
                                    onClick={() => navigate(route.path)}
                                    fontSize={'xl'}
                                    _hover={{
                                        backgroundColor: nowRoute === route.path ? routeSelectedBg : '#272c35',
                                        color: nowRoute === route.path ? '#0f131a' : '#fffcf5'
                                    }}
                                >{route.name}</Button>
                            )
                        })
                    }
                </Stack>
                <UniIcon icon='UilBars' size={'32px'} color='#c2b8a3' display={{ base: 'block', md: 'none' }} onClick={onOpen} cursor={'pointer'} />
                <DrawerComponent isOpen={isOpen} onClose={onClose} />
            </Stack>
        </Stack>
    )
}

export default Header