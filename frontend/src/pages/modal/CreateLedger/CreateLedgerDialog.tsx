import { FormProvider, useForm } from 'react-hook-form';
import { Button, Dialog, Portal } from '@chakra-ui/react';
import { useContext, useState } from 'react';
import CreateLedgerForm from './CreateLedger';
import { userAPI } from '@/service/api';
import { LedgersContext } from '@/pages/Ledgers';
import { eventBus } from '@/utils/eventBus';

const CreateLedgerDialog = ({isOpen, setIsOpen} : {isOpen : boolean, setIsOpen: React.Dispatch<React.SetStateAction<boolean>>}) => {
    const methods = useForm({mode: "all"});
    const { fetchLedgerList } = useContext(LedgersContext)!;

    const handleSubmit = async (data: any) => {
        // console.log('Form data:', data);
        try {
            const requestBody = {
                name: data.name,
                budget: data.budget,
                currency: data.currency,
                type: data.type,
                invitedUsers: data.invitedUsers.map((user) => user.email)
            }
            const response = await userAPI.createLedger(requestBody);
            setIsOpen(false);
            fetchLedgerList();
            eventBus.emit('ledger:created', response);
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
                                    New Ledger
                                </Dialog.Title>
                            </Dialog.Header>
                            <form id="new-ledger" onSubmit={methods.handleSubmit(handleSubmit, handleErrors)} className='overflow-scroll' noValidate>
                                <Dialog.Body>
                                    <CreateLedgerForm />
                                </Dialog.Body>
                            </form>
                            <Dialog.Footer>
                                <Dialog.ActionTrigger asChild>
                                    <Button>Cancel</Button>
                                </Dialog.ActionTrigger>
                                <Button type={"submit"} form='new-ledger'>Create</Button>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </FormProvider>
    )
}

export default CreateLedgerDialog;