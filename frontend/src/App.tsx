import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.js'
import { Box, Flex } from '@chakra-ui/react';
import SideBar from './components/sidebar/sidebar.js';

function App() {

    return (
        <div>
            <Flex minH={"100vh"}>
                <Box w="250px" bg="white" p={4}>
                    <SideBar />
                </Box>
                <Box w="100%" bg="gray.50">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        
                    </Routes>
                </Box>
            </Flex>
        </div>
    )
}

export default App;
