import type { ReactNode } from 'react';
interface User {
    username: string;
    firstName: string;
    lastName: string;
    email?: string;
    avatar?: string;
}
interface UserContextType {
    user: User | null;
    loading: boolean;
    error: string | null;
    fetchUserInfo: () => Promise<void>;
    refreshUserInfo: () => Promise<void>;
    clearUserInfo: () => void;
}
export declare function UserProvider({ children }: {
    children: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
export declare function useUser(): UserContextType;
export {};
