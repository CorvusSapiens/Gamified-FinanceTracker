import { Routes, Route, Navigate } from 'react-router-dom'
import { UserProvider } from './service/userContext';
import { CurrentLedgerProvider } from './service/currentLedgerContext'
import ProtectedRoute from './service/protectedRoute';
        
import Login from './pages/Login';
import Home from './pages/Home'
import Insights from './pages/Insights'
import Accounts from './pages/Accounts'
import Ledgers from './pages/Ledgers'
import Budget from './pages/Budget'
import Achievements from './pages/Achievements';
import Settings from './pages/Settings.js';
import { Register } from './pages/Register.js';
import AppLayout from './components/pageLayout/index.js';
import StoreManagement from './pages/ops/StoreManagement.js';
import Unauthorised from './pages/Unauthorised.js';

import { Toaster } from "@/components/ui/toaster"; // your toaster root component


function App() {
    return (
        <UserProvider>
            <CurrentLedgerProvider>
                <Toaster />

                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    {/* <Route path="/" element={
                        <ProtectedRoute><Home /></ProtectedRoute>
                    } />
                    <Route path="/insights" element={
                        <ProtectedRoute><Insights /></ProtectedRoute>
                    } />
                    <Route path="/accounts" element={
                        <ProtectedRoute><Accounts /></ProtectedRoute>
                    } />
                    <Route path="/ledgers" element={
                        <ProtectedRoute><Ledgers /></ProtectedRoute>
                    } />
                    <Route path="/budgets" element={
                        <ProtectedRoute><Budget /></ProtectedRoute>
                    } />
                    <Route path="/achievements" element={
                        <ProtectedRoute><Achievements /></ProtectedRoute>
                    } />
                    <Route path="/settings" element={
                        <ProtectedRoute><Settings /></ProtectedRoute>
                    } /> */}
                    <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
                        <Route path="/" element={<Home />} />
                        <Route path="/insights" element={<Insights />} />
                        <Route path="/accounts" element={<Accounts />} />
                        <Route path="/ledgers" element={<Ledgers />} />
                        <Route path="/budgets" element={<Budget />} />
                        <Route path="/achievements" element={<Achievements />} />
                        <Route path="/settings" element={<Settings />} />
                    </Route>

                    <Route path="/unauthorised" element={
                        <ProtectedRoute><Unauthorised /></ProtectedRoute>
                    } />

                    {/* Ops Routes */}
                    
                    <Route element={
                        <ProtectedRoute requiredRole={["ADMIN"]}>
                            <AppLayout />
                        </ProtectedRoute>
                    }>
                        <Route path="/store-ops" element={<StoreManagement />} />
                    </Route>
                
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
            </CurrentLedgerProvider>
        </UserProvider>
    )
}

export default App;
