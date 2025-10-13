import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { userAPI } from '@/service/api'
import { useUser } from './userContext'

interface LedgerData {
    id: number
    name: string
    expenseCategoryOptions: Array<{ value: string; label: string }>
    incomeCategoryOptions: Array<{ value: string; label: string }>
    accountOptions: Array<{ value: string; label: string }>
    currencyOptions: Array<{ value: string; label: string }>
}

interface CurrentLedgerContextType {
    currentLedgerId: number | null
    currentLedgerData: LedgerData | null
    setCurrentLedgerId: (id: number) => void
    clearCurrentLedger: () => void
    isLoading: boolean
}

const CurrentLedgerContext = createContext<CurrentLedgerContextType | undefined>(undefined)

export function CurrentLedgerProvider({ children }: { children: ReactNode }) {
    const { user, loading: userLoading } = useUser()
    const [currentLedgerId, setCurrentLedgerIdState] = useState<number | null>(null)
    const [currentLedgerData, setCurrentLedgerData] = useState<LedgerData | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        const initializeLedger = async () => {
            if (userLoading) {
                return
            }

            if (!user) {
                setCurrentLedgerIdState(null)
                setCurrentLedgerData(null)
                setIsLoading(false)
                return
            }

            setIsLoading(true)
            try {
                const saved = localStorage.getItem("currentLedgerId")
                let targetLedgerId: number | null = null

                if (saved) {
                    targetLedgerId = Number(saved)
                } else {
                    try {
                        const transactionOptions = await userAPI.getNewTransactionContext()
                        if (transactionOptions.ledgerOptions && transactionOptions.ledgerOptions.length > 0) {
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
                    await loadLedgerData(targetLedgerId)
                }
            } catch (error) {
                console.error("Failed to initialize ledger:", error)
            } finally {
                setIsLoading(false)
            }
        }

        initializeLedger()
    }, [user, userLoading]) 

    const loadLedgerData = async (ledgerId: number) => {
        try {
            const data = await userAPI.getNewTransactionContext()
            
            const ledgerData: LedgerData = {
                id: ledgerId,
                name: data.ledgerOptions.find((option: any) => Number(option.value) === ledgerId)?.label || 'Unknown Ledger',
                expenseCategoryOptions: data.expenseCategoryOptions || [],
                incomeCategoryOptions: data.incomeCategoryOptions || [],
                accountOptions: data.accountOptions || [],
                currencyOptions: data.currencyOptions || []
            }
            
            setCurrentLedgerData(ledgerData)
        } catch (error) {
            console.error("Failed to load ledger data:", error)
        }
    }

    const setCurrentLedgerId = async (id: number) => {
        setCurrentLedgerIdState(id)
        localStorage.setItem("currentLedgerId", id.toString())
        await loadLedgerData(id)
    }

    const clearCurrentLedger = () => {
        setCurrentLedgerIdState(null)
        setCurrentLedgerData(null)
        localStorage.removeItem("currentLedgerId")
    }

    return (
        <CurrentLedgerContext.Provider value={{ 
            currentLedgerId, 
            currentLedgerData, 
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
