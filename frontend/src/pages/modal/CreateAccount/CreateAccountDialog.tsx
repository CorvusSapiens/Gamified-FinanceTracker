import { FormProvider, useForm } from 'react-hook-form';
import { Button, Dialog, Portal } from '@chakra-ui/react';
import { useContext, useState } from 'react';
import CreateAccountForm from './CreateAccount';
import { userAPI } from '@/service/api';
import { AccountsContext } from '@/pages/Accounts';

const CreateAccountDialog = ({isOpen, setIsOpen} : {isOpen : boolean, setIsOpen: React.Dispatch<React.SetStateAction<boolean>>}) => {
    const methods = useForm({mode: "all"});
    const { fetchAccountList } = useContext(AccountsContext)!;

    const handleSubmit = async (data: any) => {
        // console.log('Form data:', data);
        try {
            const requestBody = {
                name: data.name,
                balance: data.balance,
                currency: data.currency,
                isCard: data.type == 'card',
                cardNumber: data.cardNumber
            }
            const response = await userAPI.createAccount(requestBody);
            setIsOpen(false);
            fetchAccountList();
        } catch (error) {
            const errorResponse = error.response.data;
            
            methods.setError(errorResponse.field, {message: errorResponse.message});
            console.error(error);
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
                                    New Account
                                </Dialog.Title>
                            </Dialog.Header>
                            <form id="new-account" onSubmit={methods.handleSubmit(handleSubmit, handleErrors)} className='overflow-scroll' noValidate>
                                <Dialog.Body>
                                    <CreateAccountForm />
                                </Dialog.Body>
                            </form>
                            <Dialog.Footer>
                                <Dialog.ActionTrigger asChild>
                                    <Button>Cancel</Button>
                                </Dialog.ActionTrigger>
                                <Button type={"submit"} form='new-account'>Record</Button>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </FormProvider>
    )
}

export default CreateAccountDialog;