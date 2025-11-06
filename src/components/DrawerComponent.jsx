import React from 'react'
import { Button, Divider, Drawer, DrawerBody, DrawerCloseButton, DrawerContent, DrawerFooter, DrawerHeader, DrawerOverlay, Input, Stack, } from "@chakra-ui/react";
import { useNavigate } from 'react-router-dom';

const DrawerComponent = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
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
  return (
    <Drawer
      isOpen={isOpen}
      placement='rigth'
      onClose={onClose}
      bgColor={'#181d25'} color={"white"}
    >
      <DrawerContent bgColor={'#181d25'} color={"white"}>
        <DrawerCloseButton />
        <DrawerHeader>Menu</DrawerHeader>
        <Divider />
        <DrawerBody>
          <Stack flexDir={'column'} gap={4}>
            {
              routes.map(route => {
                return (
                  <Button p={8} borderRadius={8}
                    fontSize={'2xl'}
                    bgColor={'transparent'}
                    color={'white'}
                    border={'1px solid white'}
                    _hover={{
                      bgColor: '#f5c73d',
                      color: '#0f131a',
                      borderColor: '#f5c73d'
                    }} onClick={() => { navigate(route.path); onClose() }}>{route.name}</Button>
                )
              })
            }
          </Stack>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
}

export default DrawerComponent