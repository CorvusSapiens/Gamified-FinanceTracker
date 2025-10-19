import { FormProvider, useForm } from 'react-hook-form';
import Cat from '../../assets/sidebar/cat.svg'
import Pencil from '../../assets/sidebar/pencil.svg'
import Add from '../../assets/theme/chikawa/add.png'
import CreateTransactionDialog from '@/pages/modal/CreateTransaction/CreateTransactionDialog';
import { Button, Dialog, Portal } from '@chakra-ui/react';
import { useContext, useState } from 'react';
import { ThemesContext } from '../pageLayout';


interface FloatingButtonProps {
    classNameAll?: string;
    classNameCat?: string;
    classNamePen?: string;
}

const NewTransactionButton = ({
    classNameAll = "mb-4 justify-center items-center flex",
    classNameCat = "bottom-[12vh] left-11/17 -translate-x-11/17",
    classNamePen = "bottom-[10vh] left-10/17 -translate-x-10/17"
}: FloatingButtonProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, hasTheme, themed } = useContext(ThemesContext)!;
    const creataIcon = theme?.createIcon;

    return (
        <>
            <CreateTransactionDialog isOpen={isOpen} setIsOpen={setIsOpen}/>
            <div id='cat' className={`cursor-pointer ${classNameAll ?? ""}`} onClick={() => setIsOpen(true)}>
                {hasTheme?
                    (<img className={`z-51 w-[80%]`} src={Add} />): 
                    (<>
                        <img className={`absolute z-51 w-[102px] h-[80px] ${classNameCat ?? ""}`} src={Cat} />
                        <img className={`absolute z-50 w-[170px] h-[35.5px] ${classNamePen ?? ""}`} src={Pencil} />
                    </>)
                }
                {/* <img className={`absolute z-51 w-[102px] h-[80px] ${classNameCat ?? ""}`} src={Cat} />
                <img className={`absolute z-50 w-[170px] h-[35.5px] ${classNamePen ?? ""}`} src={Pencil} /> */}
                
            </div>
        </>
    );
}

export default NewTransactionButton;