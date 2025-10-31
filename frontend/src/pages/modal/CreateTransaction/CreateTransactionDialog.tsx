import { FormProvider, useForm } from 'react-hook-form';
import { Button, Dialog, Portal } from '@chakra-ui/react';
import { useState } from 'react';
import CreateTransactionForm from './CreateTransaction';
import { userAPI } from '@/service/api';
import { useContext } from 'react';
import { TransactionsContext } from '@/components/pageLayout';
import dayjs from "dayjs";
import showAchievementToast from '@/components/achievement/achivementToast';

const CreateTransactionDialog = ({isOpen, setIsOpen} : {isOpen : boolean, setIsOpen: React.Dispatch<React.SetStateAction<boolean>>}) => {
    const methods = useForm({mode: "all"});
    const [showSubmitButton, setShowSubmitButton] = useState(false);
    const refreshTransactionLog = useContext(TransactionsContext)?.refresh;
    // console.log(dayjs().format("YYYY-MM-DDTHH:mm:ss"))
    const addPendingAchievement = (achievement: any) => {       
        const existing = JSON.parse(localStorage.getItem("pendingAchievements") || "[]");
        existing.push(achievement);
        localStorage.setItem("pendingAchievements", JSON.stringify(existing));
    };

    const handleSubmit = async (data: any) => {
        
        const requestBody = {
            name: data.name,
            ledger: data.ledger,
            type: data.type ?? "Expense",
            account: data.account,
            amount: data.amount,
            currency: data.currency,
            category: data.category,
            date: data.date ? dayjs(data.date).format("YYYY-MM-DD") : dayjs().format("YYYY-MM-DD"),
            interval: data.interval,
            unit: data.unit,
            recurrent: data.isRecurrent !== undefined ? data.isRecurrent : false,
            hasEndDate: data.hasEndDate !== undefined ? data.hasEndDate : false,
            recurStartDate: data.recurStartDate ? dayjs(data.recurStartDate).format("YYYY-MM-DD") : null,
            recurEndDate: data.recurEndDate ? dayjs(data.recurEndDate).format("YYYY-MM-DD") : null
        }
        // console.log(requestBody);

        // Check if achievement First Transaction is unlocked
        let first_transaction_unlocked = false;
        try {
            first_transaction_unlocked = await userAPI.checkAchievementUnlocked("First Transaction");
        } catch (error) {
            console.warn("Failed to check if achievement is unlocked:", error);
        }

        // Create if achievement big spender is unlocked 
        let big_spender_unlocked = false;
        try {
            big_spender_unlocked = await userAPI.checkAchievementUnlocked("Big Spender");
        } catch (error) {
            console.warn("Failed to check if achievement is unlocked:", error);
        }

        //check achievement small steps unloacked
        let small_steps_unlocked = false;
        try {
            small_steps_unlocked = await userAPI.checkAchievementUnlocked("Small Steps");
        } catch (error) {
            console.warn("Failed to check if achievement is unlocked:", error);
        }

        let transactionResponse;
        try {
            transactionResponse = await userAPI.createNewTransaction(requestBody);
        } catch (error) {
            console.error("Failed to create transaction:", error);
            return; 
        }

        // Handle achievement unlocking display
        if (!big_spender_unlocked) {
            try {
                const achievement1 = await userAPI.getAchievementbyName("Big Spender");
                addPendingAchievement(achievement1);
            } catch (error) {
                console.warn("Failed to fetch or display achievement:", error);
            }
        }


        if (!first_transaction_unlocked) {
            try {
                const achievement2 = await userAPI.getAchievementbyName("First Transaction");
                addPendingAchievement(achievement2);
            } catch (error) {
                console.warn("Failed to fetch or display achievement:", error);
            }
        } else {
            console.log("Achievement already unlocked");
        }

        

        if (!small_steps_unlocked) {
            try {
                const achievement3 = await userAPI.getAchievementbyName("Small Steps");
                addPendingAchievement(achievement3);
            } catch (error) {
                console.warn("Failed to fetch or display achievement:", error);
            }
        } else {
            console.log("Achievement already unlocked");
        }

        setIsOpen(false);
        if (refreshTransactionLog) {
            refreshTransactionLog();
        }
        window.location.reload();

      
    }

    const handleErrors = (errors: any) => {
        // console.error('Form validation failed:', errors);
    }

    return (
        <FormProvider {...methods} >
            <Dialog.Root open={isOpen} onOpenChange={(open) => setIsOpen(open.open)} onExitComplete={()=>methods.reset()} scrollBehavior={"inside"} size={"md"}>
                <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                        <Dialog.Content>
                            <Dialog.Header>
                                <Dialog.Title>
                                    New Transaction Record
                                </Dialog.Title>
                            </Dialog.Header>
                            <form id="new-transaction" onSubmit={methods.handleSubmit(handleSubmit, handleErrors)} className='overflow-scroll' noValidate>
                                <Dialog.Body>
                                    <CreateTransactionForm onDataReady={setShowSubmitButton}/>
                                </Dialog.Body>
                            </form>
                            <Dialog.Footer>
                                <Dialog.ActionTrigger asChild>
                                    <Button>Cancel</Button>
                                </Dialog.ActionTrigger>
                                {showSubmitButton ? (<Button type={"submit"} form='new-transaction'>Record</Button>) : <></>}
                            </Dialog.Footer>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </FormProvider>
    )
}

export default CreateTransactionDialog;