import { Menu } from '@chakra-ui/react';
import ReactDatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css"

const DatePicker = ({ selectedDate, onDateChange, children }) => {
    
    return(
        <div className='w-full h-full'>
            hi
            <ReactDatePicker className='w-full' customInput={<Input />}/>
        </div>
    )
};

export default DatePicker;