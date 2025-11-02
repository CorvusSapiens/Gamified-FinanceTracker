// contexts/UserContext.tsx
import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { apiClient } from './axios'

interface User {
    username: string
    firstName: string
    lastName: string
    email?: string
    avatar?: string
    userId?: number
    // theme?: UserTheme
}

interface UserContextType {
    user: User | null
    loading: boolean
    error: string | null
    fetchUserInfo: () => Promise<void>
    refreshUserInfo:() => Promise<void>
    clearUserInfo:() => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchUserInfo = async () => {
        try {
            setLoading(true)
            const response: any = await apiClient.post('/auth/validate', null, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            const userData = response.data;
            // Map the response data to User interface
            // The backend returns: valid, username, userId, role
            setUser({
                username: userData.username || '',
                firstName: userData.firstName || '',
                lastName: userData.lastName || '',
                email: userData.email,
                avatar: userData.avatar,
                userId: userData.userId || userData.user_id, // Support both camelCase and snake_case
            });
        } catch (err) {
            setError('Network Error')
            console.error('Failed to fetch user info', err)
        } finally {
            setLoading(false)
        }
    }

    const refreshUserInfo = async() => {
        await fetchUserInfo();
    }

    const clearUserInfo = () => {
        setUser(null);
        setLoading(false);
        setError(null);
    }

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token) {
            fetchUserInfo()
        } else {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        const handleLocalStorage = (e:StorageEvent) =>{
            if (e.key === "token") {
                if (e.newValue) {
                    fetchUserInfo();
                } else {
                    clearUserInfo();
                }
            }
        }
        window.addEventListener('storage', handleLocalStorage);
        return () => removeEventListener('storage', handleLocalStorage);
    }, []);

    return (
        <UserContext.Provider value={{ user, loading, error, fetchUserInfo, refreshUserInfo, clearUserInfo }}>
            {children}
        </UserContext.Provider>
    )
}

export function useUser() {
    const context = useContext(UserContext)
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider')
    }
    return context
}