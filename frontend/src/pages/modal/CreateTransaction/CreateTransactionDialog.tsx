import { FormProvider, useForm } from 'react-hook-form';
import { Button, Dialog, Portal } from '@chakra-ui/react';
import { useState } from 'react';
import CreateTransactionForm from './CreateTransaction';
import { userAPI } from '@/service/api';
import { useContext } from 'react';
import { TransactionsContext } from '@/pages/Home';
import showAchievementToast from '@/components/achievement/achivementToast';

const CreateTransactionDialog = ({isOpen, setIsOpen} : {isOpen : boolean, setIsOpen: React.Dispatch<React.SetStateAction<boolean>>}) => {
    const methods = useForm({mode: "all"});
    const [showSubmitButton, setShowSubmitButton] = useState(false);
    const ctx = useContext(TransactionsContext)?.fetchTransactionList;

    const handleSubmit = async (data: any) => {
        
        const requestBody = {
            name: data.name,
            ledger: data.ledger,
            type: data.type ?? "Expense",
            account: data.account,
            amount: data.amount,
            currency: data.currency,
            category: data.category,
            date: data.date ? data.date.toISOString().split("T")[0] : null,
            interval: data.interval,
            unit: data.unit,
            recurrent: data.isRecurrent !== undefined ? data.isRecurrent : false,
            hasEndDate: data.hasEndDate !== undefined ? data.hasEndDate : false,
            recurStartDate: data.recurStartDate ? data.recurStartDate.toISOString().split("T")[0] : null,
            recurEndDate: data.recurEndDate ? data.recurEndDate.toISOString().split("T")[0] : null
        }
        console.log(requestBody);

        // Check if achievement 1 is unlocked
        let unlocked = false;
        try {
            unlocked = await userAPI.checkAchievementUnlocked(1);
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

        if (!unlocked) {
            try {
                const achievement = await userAPI.getAchievement(1);
                showAchievementToast(achievement);
                console.log("Achievement unlocked:", achievement.name);
            } catch (error) {
                console.warn("Failed to fetch or display achievement:", error);
            }
        } else {
            console.log("Achievement already unlocked");
        }

        setIsOpen(false);
        if (ctx) {
            await ctx();
        }
      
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