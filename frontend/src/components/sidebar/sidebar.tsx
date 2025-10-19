import { BiLineChart, BiListUl, BiSolidBookBookmark, BiSolidMedal, BiSolidPieChartAlt, BiCreditCard } from 'react-icons/bi';
import { BsGear } from 'react-icons/bs';
import { BiStore } from 'react-icons/bi';
import type React from 'react';

import MenuItem from './menuitem';

import { useState } from 'react';

import NewTransactionButton from './NewTransactionButton';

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

const OpsItems = [
    {
        title: 'Store Management',
        icon: BiStore,
        link: '/store-ops'
    },
    {
        title: 'Settings',
        icon: BsGear,
        link: '/settings'
    }
]

interface SideBarProps {
    className?: string;
    testMode?: boolean;
    catEvent?: void;
    props?: React.ReactNode;
    showCat?: boolean; 
}

const SideBar = ({
    className,
    testMode,
    catEvent,
    showCat = true,
    ...props
}: SideBarProps) => {
    const [currentPath, setCurrentPath] = useState('/');

    return (
        <div className={`${className? className : ''} h-full flex flex-col justify-between`}>
            <div id='top' className='w-full h-fit flex flex-col gap-4'>
                {
                    localStorage.getItem('role') == 'USER' ?
                    MainItems.map((item, index) => (
                        <MenuItem key={index} item={{ text: item.title, icon: item.icon, link: item.link }} testMode={testMode} onNavigate={testMode ? ()=>setCurrentPath(item.link) : undefined} currentPath={testMode ? currentPath : undefined}/>
                    )) :
                    OpsItems.map((item, index) => (
                        <MenuItem key={index} item={{ text: item.title, icon: item.icon, link: item.link }} testMode={testMode} onNavigate={testMode ? ()=>setCurrentPath(item.link) : undefined} currentPath={testMode ? currentPath : undefined}/>
                    ))
                }
            </div>

            <div id='bottom' className='w-full h-fit flex flex-col gap-4'>
                {showCat && <NewTransactionButton />}  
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