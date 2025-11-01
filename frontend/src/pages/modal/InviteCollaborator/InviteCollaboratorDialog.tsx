import { FormProvider, useForm } from 'react-hook-form';
import { Button, Dialog, Portal } from '@chakra-ui/react';
import InviteCollaborator from './InviteCollaborator';
import { userAPI } from '@/service/api';
import { useContext } from 'react';
import { LedgersContext } from '@/pages/Ledgers';

const InviteCollaboratorDialog = ({isOpen, setIsOpen, ledgerId} : {isOpen : boolean, setIsOpen: React.Dispatch<React.SetStateAction<boolean>>, ledgerId: number}) => {
    const methods = useForm({mode: "all"});
    const { fetchCurrentLedgerCollaborators } = useContext(LedgersContext)!;
    const handleSubmit = async (data: any) => {
        // console.log('Form data:', data);
        try {
            const response = await userAPI.inviteUserForExistingLedger(ledgerId, data.invitedUsers);
            setIsOpen(false);
            fetchCurrentLedgerCollaborators();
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
                                    Invite Collaborators
                                </Dialog.Title>
                            </Dialog.Header>
                            <form id="invite-collaborator" onSubmit={methods.handleSubmit(handleSubmit, handleErrors)} className='overflow-scroll' noValidate>
                                <Dialog.Body>
                                    <InviteCollaborator ledgerId={ledgerId} />
                                </Dialog.Body>
                            </form>
                            <Dialog.Footer>
                                <Dialog.ActionTrigger asChild>
                                    <Button>Cancel</Button>
                                </Dialog.ActionTrigger>
                                <Button type={"submit"} form='invite-collaborator'>Invite</Button>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </FormProvider>
    )
}

export default InviteCollaboratorDialog;