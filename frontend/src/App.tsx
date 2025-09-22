import Home from './pages/Home.js'
import Budget from './pages/Budget.js'
import Insights from './pages/Insights.js'
import { Box, Flex } from '@chakra-ui/react';
import SideBar from './components/sidebar/sidebar.js';
import Achievement from './pages/Achievement/achievementPage.js';
import Login from './pages/Login';
import { UserProvider } from './service/userContext.js';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import ProtectedRoute from './service/protectedRoute';

function App() {
  const { pathname } = useLocation();
  const hideSidebar = pathname === '/login';

  return (
    <div>
      <Flex minH={"100vh"}>
        {!hideSidebar && (
          <Box w="250px" bg="white" p={4}>
            <SideBar />
          </Box>
        )}
        <Box w="100%" bg="gray.50">
          <UserProvider>
            <Routes>
              <Route path="/login" element={<Login />} />

              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/budgets"
                element={
                  <ProtectedRoute>
                    <Budget />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/achievements"
                element={
                  <ProtectedRoute>
                    <Achievement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/insights"
                element={
                  <ProtectedRoute>
                    <Insights />
                  </ProtectedRoute>
                }
              />

              {/* Default: go to /login if no token, else home */}
              <Route
                path="*"
                element={
                  localStorage.getItem('token')
                    ? <Navigate to="/" replace />
                    : <Navigate to="/login" replace />
                }
              />
            </Routes>
          </UserProvider>
        </Box>
      </Flex>
    </div>
  )
}

export default App;
