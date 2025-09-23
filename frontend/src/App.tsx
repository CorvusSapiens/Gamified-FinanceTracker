import { Routes, Route } from 'react-router-dom'
import Achievement from './pages/Achievement/achievementPage.js';
import { UserProvider } from './service/userContext.js';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import ProtectedRoute from './service/protectedRoute';
        
import Login from './pages/Login';
import Home from './pages/Home'
import Insights from './pages/Insights'
import Accounts from './pages/Accounts'
import Ledgers from './pages/Ledgers'
import Budget from './pages/Budget'
import Achievements from './pages/Achievements';

function App() {
  const { pathname } = useLocation();
  const hideSidebar = pathname === '/login';

    return (
        <UserProvider>
          <Routes>
              <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
              <Route path="/insights" element={<ProtectedRoute><Insights /></ProtectedRoute>} />
              <Route path="/accounts" element={<ProtectedRoute><Accounts /></ProtectedRoute>} />
              <Route path="/ledgers" element={<ProtectedRoute><Ledgers /></ProtectedRoute>} />
              <Route path="/budgets" element={<ProtectedRoute><Budget /></ProtectedRoute>} />
              <Route path="/achievements" element={<ProtectedRoute><Achievements /></ProtectedRoute>} />
            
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
    )
}

export default App;
