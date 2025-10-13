import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { userAPI } from '@/service/api'
import { useUser } from './userContext'

interface CurrentLedgerContextType {
    currentLedgerId: number | null
    setCurrentLedgerId: (id: number) => void
    clearCurrentLedger: () => void
    isLoading: boolean
}

const CurrentLedgerContext = createContext<CurrentLedgerContextType | undefined>(undefined)

export function CurrentLedgerProvider({ children }: { children: ReactNode }) {
    const { user, loading: userLoading } = useUser()
    const [currentLedgerId, setCurrentLedgerIdState] = useState<number | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        const initializeLedger = async () => {
            if (userLoading) {
                return
            }

            if (!user) {
                setCurrentLedgerIdState(null)
                setIsLoading(false)
                return
            }

            setIsLoading(true)
            try {
                const saved = localStorage.getItem("currentLedgerId")
                let targetLedgerId: number | null = saved ? Number(saved) : null

                if (!targetLedgerId) {
                    try {
                        const transactionOptions = await userAPI.getNewTransactionContext()
                        if (transactionOptions.ledgerOptions?.length) {
                            targetLedgerId = Number(transactionOptions.ledgerOptions[0].value)
                            localStorage.setItem("currentLedgerId", targetLedgerId.toString())
                        }
                    } catch (apiError) {
                        console.error("Failed to fetch transaction options:", apiError)
                        setIsLoading(false)
                        return
                    }
                }

                if (targetLedgerId) {
                    setCurrentLedgerIdState(targetLedgerId)
                }
            } catch (error) {
                console.error("Failed to initialize ledger:", error)
            } finally {
                setIsLoading(false)
            }
        }

        initializeLedger()
    }, [user, userLoading]) 

    const setCurrentLedgerId = (id: number) => {
        setCurrentLedgerIdState(id)
        localStorage.setItem("currentLedgerId", id.toString())
    }

    const clearCurrentLedger = () => {
        setCurrentLedgerIdState(null)
        localStorage.removeItem("currentLedgerId")
    }

    return (
        <CurrentLedgerContext.Provider value={{ 
            currentLedgerId, 
            setCurrentLedgerId, 
            clearCurrentLedger,
            isLoading 
        }}>
            {children}
        </CurrentLedgerContext.Provider>
    )
}

export function useCurrentLedger() {
    const context = useContext(CurrentLedgerContext)
    if (!context) throw new Error('useCurrentLedger must be used within a CurrentLedgerProvider')
    return context
}