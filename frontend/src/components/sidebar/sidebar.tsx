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
    hasTheme?: boolean;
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
        <div className={`${className? className : ''} h-full grid grid-rows-[0.7fr_0.3fr]`}>
            <div id='top' className={`w-full ${localStorage.getItem("role") == "ADMIN" ? 'flex flex-col' : 'grid auto-rows-[1fr]'} gap-3 px-2`}>
                {/* <div> LOGO </div> */}
                {
                    localStorage.getItem('role') == 'USER' ?
                    MainItems.map((item, index) => (
                        <div key={item.link ?? index} className="min-h-0">
                            <MenuItem
                            idx={index}
                            item={{ text: item.title, icon: item.icon, link: item.link }}
                            testMode={testMode}
                            onNavigate={testMode ? () => setCurrentPath(item.link) : undefined}
                            currentPath={testMode ? currentPath : undefined}
                            />
                        </div>
                    )) :
                    OpsItems.map((item, index) => (
                        <div key={item.link ?? index} className="h-18">
                        <MenuItem idx={index} key={index} item={{ text: item.title, icon: item.icon, link: item.link }} testMode={testMode} onNavigate={testMode ? ()=>setCurrentPath(item.link) : undefined} currentPath={testMode ? currentPath : undefined}/>
                        </div>
                    ))
                }
            </div>

            <div id='bottom' className="w-full grid gap-4 px-2">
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