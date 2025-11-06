import { Outlet } from "react-router-dom";
import {
    Stack,
} from "@chakra-ui/react";
import Header from "./Header";
import Footer from "./Footer";

const Layout = () => {

    return (
        <Stack
            bgColor={"#181d25"}
            color={"white"}
            minH={"100vh"}
            w={"100%"}
            p={5}
            m={0}
            spacing={0}
        >
            <Header />
            <Stack p={8}>
                <Outlet />
            </Stack>
            <Footer />
        </Stack>
    );
};

export default Layout;
