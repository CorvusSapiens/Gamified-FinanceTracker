import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.js'
import Budget from './pages/Budget.js'
import Insights from './pages/Insights.js'
import { Box, Flex } from '@chakra-ui/react';
import SideBar from './components/sidebar/sidebar.js';
import Achievement from './pages/Achievement/achievementPage.js';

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
                        <Route path="/budgets" element={<Budget />} />
                        <Route path="/achievements" element={<Achievement />} />
                        <Route path="/insights" element={<Insights />} />

                    </Routes>
                </Box>

            </Flex>
        </div>
    )
}

export default App;
