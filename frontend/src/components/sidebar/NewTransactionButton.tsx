import { FormProvider, useForm } from 'react-hook-form';
import Cat from '../../assets/sidebar/cat.svg'
import Pencil from '../../assets/sidebar/pencil.svg'
import CreateTransactionForm from '../../pages/modal/CreateTransaction/CreateTransaction';
import { Button, CloseButton, Dialog, Portal } from '@chakra-ui/react';
import { useState } from 'react';

interface FloatingButtonProps {
    classNameAll?: string;
    classNameCat?: string;
    classNamePen?: string;
}

const NewTransactionButton = ({ 
    classNameAll="mb-4 relative justify-center flex", 
    classNameCat="bottom-[12vh] left-11/17 -translate-x-11/17",
    classNamePen="bottom-[10vh] left-10/17 -translate-x-10/17"
}:FloatingButtonProps) => {
    const methods = useForm({mode: "all"});
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = async (data: any) => {
        console.log('Form data:', data);
        setIsOpen(false);
    }

    const handleErrors = (errors: any) => {
        console.log('❌ ERROR - Form validation failed:', errors);
        console.log('📊 Current form values:', methods.getValues());
    }

    const [showSubmitButton, setShowSubmitButton] = useState(false);

    return (
        <FormProvider {...methods} >
            <Dialog.Root open={isOpen} onOpenChange={(open) => setIsOpen(open.open)} onExitComplete={()=>methods.reset()} scrollBehavior={"inside"} size={"md"}>
                <Dialog.Trigger asChild>
                    <div id='cat' className={`cursor-pointer ${classNameAll ?? ""}`}>
                        <img className={`absolute z-51 w-[102px] h-[80px] ${classNameCat ?? ""}`} src={Cat} />
                        <img className={`absolute z-50 w-[170px] h-[35.5px] ${classNamePen ?? ""}`} src={Pencil} />
                    </div>
                </Dialog.Trigger>
                <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                        <Dialog.Content>
                            <Dialog.Header>
                                <Dialog.Title>
                                    Record New Transaction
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
                                {showSubmitButton && (<Button type={"submit"} form='new-transaction'>Record</Button>)}
                            </Dialog.Footer>
                            {/* <Dialog.CloseTrigger>
                                <CloseButton />
                            </Dialog.CloseTrigger> */}
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </FormProvider>
    );
}

export default NewTransactionButton;