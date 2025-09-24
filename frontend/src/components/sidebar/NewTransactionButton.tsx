import { FormProvider, useForm } from 'react-hook-form';
import Cat from '../../assets/sidebar/cat.svg'
import Pencil from '../../assets/sidebar/pencil.svg'
import CreateTransactionDialog from '@/pages/modal/CreateTransaction/CreateTransactionDialog';
import { Button, Dialog, Portal } from '@chakra-ui/react';
import { useState } from 'react';


interface FloatingButtonProps {
    classNameAll?: string;
    classNameCat?: string;
    classNamePen?: string;
}

const NewTransactionButton = ({
    classNameAll = "mb-4 relative justify-center flex",
    classNameCat = "bottom-[12vh] left-11/17 -translate-x-11/17",
    classNamePen = "bottom-[10vh] left-10/17 -translate-x-10/17"
}: FloatingButtonProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <CreateTransactionDialog isOpen={isOpen} setIsOpen={setIsOpen}/>
            <div id='cat' className={`cursor-pointer ${classNameAll ?? ""}`} onClick={() => setIsOpen(true)}>
                <img className={`absolute z-51 w-[102px] h-[80px] ${classNameCat ?? ""}`} src={Cat} />
                <img className={`absolute z-50 w-[170px] h-[35.5px] ${classNamePen ?? ""}`} src={Pencil} />
            </div>
        </>
    );
}

export default NewTransactionButton;