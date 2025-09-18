import { link } from 'fs';
import { FaChartLine, FaListUl } from 'react-icons/fa6';
import { BiLineChart, BiListUl, BiSolidBookBookmark, BiSolidMedal, BiSolidPieChartAlt, BiCreditCard } from 'react-icons/bi';
import { BsGear } from 'react-icons/bs';
import type React from 'react';

import MenuItem from './menuitem';
import Cat from '../../assets/sidebar/cat.svg'
import Pencil from '../../assets/sidebar/pencil.svg'
import CreateTransactionForm from '@/pages/modal/CreateTransaction';
import { useState } from 'react';
import { Dialog, Portal } from '@chakra-ui/react';

const MainItems = [
    {
        title: 'Dashboard',
        icon: BiLineChart,
        link: '/'
    },
    {
        title: 'Insights',
        icon: BiListUl,
        link: '/insights'
    },
    {
        title: 'Accounts',
        icon: BiCreditCard,
        link: '/accounts'
    },
    {
        title: 'Ledgers',
        icon: BiSolidBookBookmark,
        link: '/ledgers'
    },
    {
        title: 'Budgets',
        icon: BiSolidPieChartAlt,
        link: '/budgets'
    },
    {
        title: 'Achievements',
        icon: BiSolidMedal,
        link: '/achievements'
    },
    {
        title: 'Settings',
        icon: BsGear,
        link: '/settings'
    }
]

const MiscItems = [
    
]

const SideBar = ({ className, testMode, catEvent, ...props }: { className?: string, testMode?:boolean, catEvent?: void, props?: React.ReactNode }) => {
    const [currentPath, setCurrentPath] = useState('/');

    return (
        <div className={`${className? className : ''} h-full flex flex-col justify-between`}>
            <div id='top' className='w-full h-fit flex flex-col gap-4'>
                {
                    MainItems.map((item, index) => (
                        <MenuItem key={index} item={{ text: item.title, icon: item.icon, link: item.link }} testMode={testMode} onNavigate={testMode ? ()=>setCurrentPath(item.link) : undefined} currentPath={testMode ? currentPath : undefined}/>
                    ))
                }
            </div>

            <div id='bottom' className='w-full h-fit flex flex-col gap-4'>
                <Dialog.Root placement={"center"} >
                    <Dialog.Trigger asChild>
                        <div id='cat' className='mb-4 relative overflow-clip h-30 flex justify-center cursor-pointer' onClick={()=>catEvent}>
                            <img className='z-10 w-20 h-20' src={Cat}/>
                            <img className='absolute bottom-0 w-full' src={Pencil} />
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
                                <Dialog.Body>
                                    <CreateTransactionForm />
                                </Dialog.Body>
                            </Dialog.Content>
                        </Dialog.Positioner>
                    </Portal>
                </Dialog.Root>
                
                {
                    // MiscItems.map((item, index) => (
                    //     <MenuItem key={index} item={{ text: item.title, icon: item.icon, link: item.link }} testMode={testMode}/>
                    // ))
                }
            </div>
        </div>
    )
}

export default SideBar;