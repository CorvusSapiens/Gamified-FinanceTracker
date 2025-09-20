import { Box, Checkbox, createListCollection, Field, Fieldset, Flex, HStack, Input, InputGroup, Dialog, SegmentGroup, SegmentGroupIndicator, Select, Switch } from "@chakra-ui/react"
import { useEffect, useState } from "react";
import { HiMiniArrowRightEndOnRectangle, HiMiniArrowRightStartOnRectangle } from 'react-icons/hi2';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"
import { BsFillPersonFill, BsPeopleFill } from 'react-icons/bs';

const ledgerOptions = createListCollection({
    items: [
        { value: "0", label: 'My General', type: 'personal' },
        { value: "1", label: 'FT Inc.', type: 'collab' },
        { value: "2", label: 'Me & Chimi', type: 'collab' },
    ]
});

const accountOptions = createListCollection({
    items: [
        { value: "0", label: 'CBA Debit Card'},
        { value: "1", label: 'CBAC Credit Card'},
        { value: "2", label: 'Cash'},
    ]
});

const currencyOptions = createListCollection({
    items: [
        { value: 'au', label: 'AUD' },
        { value: 'us', label: 'USD' },
        { value: 'cn', label: 'CNY' },
    ]
});

const expenseCategoryOptions = createListCollection({
    items: [
        { value: 'shopping', label: 'Shopping' },
        { value: 'entertain', label: 'Entertainment' },
        { value: 'grocery', label: 'Grocery' },
        { value: 'food', label: 'Food' },
        { value: 'transport', label: 'Transport' },
        { value: 'health', label: 'Health' },
        { value: 'others', label: 'Others' },
    ]
});

const incomeCategoryOptions = createListCollection({
    items: [
        { value: 'salary', label: 'Salary' },
        { value: 'bonus', label: 'Bonus' },
        { value: 'investment', label: 'Investment' },
        { value: 'others', label: 'Others' },
    ]
});

const transactionTypeSegments = (type: string, onSelectionChange: React.Dispatch<React.SetStateAction<'Expense' | 'Income'>>) => {
    return (
        <SegmentGroup.Root defaultValue={'Expense'} value={type} onValueChange={(e) => onSelectionChange(e.value!)}>
            <SegmentGroupIndicator />
            <SegmentGroup.Items items={
                [
                    {
                        value: 'Expense',
                        label: (
                            <HStack>
                                <HiMiniArrowRightStartOnRectangle />
                                Expense
                            </HStack>
                        )
                    },
                    {
                        value: 'Income',
                        label: (
                            <HStack>
                                <HiMiniArrowRightEndOnRectangle />
                                Income
                            </HStack>
                        )
                    }
                ]
            } />
        </SegmentGroup.Root>
    )
}

const ledgerSelection = (ledger: string, onSelectionChange: React.Dispatch<React.SetStateAction<string>>) => {
    // var selectedItem:{value: number; label: string; type: string} = {value:0, label:'-', type: 'personal'};
    // useEffect(()=>{
    //     selectedItem = ledgerOptions.items.find(item => item.value === ledger)!;
    // },[ledger]);
    return (
        <Select.Root collection={ledgerOptions} value={[ledger.toString()]} onValueChange={(detail) => onSelectionChange(detail.value[0])}>
            <Select.HiddenSelect />
            <Select.Control>
                <Select.Trigger>
                    <Select.ValueText />
                </Select.Trigger>
                <Select.IndicatorGroup>
                    <Select.Indicator />
                </Select.IndicatorGroup>
            </Select.Control>
            <Select.Positioner>
                <Select.Content>
                    {ledgerOptions.items.map((item) => (
                        <Select.Item key={item.value} item={item}>
                            <HStack>
                                {item.type === 'personal' ? (<BsFillPersonFill />) : (<BsPeopleFill />)}
                                {item.label}
                            </HStack>
                            <Select.ItemIndicator />
                        </Select.Item>
                    ))}
                </Select.Content>
            </Select.Positioner>
        </Select.Root>
    );
}

const accountSelection = (account: string, onSelectionChange: React.Dispatch<React.SetStateAction<string>>) => {
    // var selectedItem:{value: number; label: string; type: string} = {value:0, label:'-', type: 'personal'};
    // useEffect(()=>{
    //     selectedItem = ledgerOptions.items.find(item => item.value === ledger)!;
    // },[ledger]);
    return (
        <Select.Root collection={accountOptions} value={[account.toString()]} onValueChange={(detail) => onSelectionChange(detail.value[0])}>
            <Select.HiddenSelect />
            <Select.Control>
                <Select.Trigger>
                    <Select.ValueText />
                </Select.Trigger>
                <Select.IndicatorGroup>
                    <Select.Indicator />
                </Select.IndicatorGroup>
            </Select.Control>
            <Select.Positioner>
                <Select.Content>
                    {accountOptions.items.map((item) => (
                        <Select.Item key={item.value} item={item}>
                            <HStack>
                                {item.label}
                            </HStack>
                            <Select.ItemIndicator />
                        </Select.Item>
                    ))}
                </Select.Content>
            </Select.Positioner>
        </Select.Root>
    );
}

const currencySelection = (currency: string, onSelectionChange: React.Dispatch<React.SetStateAction<string>>) => {
    return (
        <Select.Root collection={currencyOptions} value={[currency]} onValueChange={(e) => onSelectionChange(e.value[0])}>
            <Select.HiddenSelect />
            <Select.Control>
                <Select.Trigger>
                    <Select.ValueText />
                </Select.Trigger>
                <Select.IndicatorGroup>
                    <Select.Indicator />
                </Select.IndicatorGroup>
            </Select.Control>
            <Select.Positioner>
                <Select.Content>
                    {currencyOptions.items.map((item) => (
                        <Select.Item key={item.value} item={item}>
                            {item.label}
                            <Select.ItemIndicator />
                        </Select.Item>
                    ))}
                </Select.Content>
            </Select.Positioner>
        </Select.Root>
    );
}

const categorySelection = (isExpense: boolean, category: string, onSelectionChange: React.Dispatch<React.SetStateAction<string>>) => {
    const categoryOptions = isExpense ? expenseCategoryOptions : incomeCategoryOptions;
    return (
        <Select.Root collection={categoryOptions} value={[category]} onValueChange={(e) => onSelectionChange(e.value[0])}>
            <Select.HiddenSelect />
            <Select.Control>
                <Select.Trigger>
                    <Select.ValueText />
                </Select.Trigger>
                <Select.IndicatorGroup>
                    <Select.Indicator />
                </Select.IndicatorGroup>
            </Select.Control>
            <Select.Positioner>
                <Select.Content>
                    {categoryOptions.items.map((item) => (
                        <Select.Item key={item.value} item={item}>
                            {item.label}
                            <Select.ItemIndicator />
                        </Select.Item>
                    ))}
                </Select.Content>
            </Select.Positioner>
        </Select.Root>
    );
}

const RecurrentInterval = (unit: string, onSelectionChange: React.Dispatch<React.SetStateAction<string>>) => {
    const intervalUnits = createListCollection({items:['Day(s)', 'Week(s)', 'Month(s)', 'Year(s)', 'Decade(s)']});
    return (
        <Select.Root collection={intervalUnits} value={[unit]} onValueChange={(e) => onSelectionChange(e.value[0])}>
            <Select.HiddenSelect />
            <Select.Control>
                <Select.Trigger>
                    <Select.ValueText />
                </Select.Trigger>
                <Select.IndicatorGroup>
                    <Select.Indicator />
                </Select.IndicatorGroup>
            </Select.Control>
            <Select.Positioner>
                <Select.Content>
                    {intervalUnits.items.map((item, index) => (
                        <Select.Item key={index} item={item}>
                            {item}
                            <Select.ItemIndicator />
                        </Select.Item>
                    ))}
                </Select.Content>
            </Select.Positioner>
        </Select.Root>
    );
}

const CreateTransactionForm = () => {
    const [type, setType] = useState<'Expense' | 'Income'>('Expense');
    const [ledger, setLedger] = useState<string>(ledgerOptions.items[0].value);
    const [account, setAccount] = useState<string>(accountOptions.items[0].value);
    const [currency, setCurrency] = useState<string>(currencyOptions.items[0].value);
    const [category, setCategory] = useState<string>(type === 'Expense' ? expenseCategoryOptions.items[0].value : incomeCategoryOptions.items[0].value);
    const [transactionDate, setTransactionDate] = useState<Date>(new Date());
    const [isRecurrent, setIsRecurrent] = useState<boolean>(false);
    const [recurrentIntervalUnit, setRecurrentIntervalUnit] = useState<string>('Day(s)');
    const [hasRecurEndDate, setHasRecurEndDate] = useState<boolean>(false);
    const [recurStartDate, setRecurStartDate] = useState<Date>(new Date());
    const [recurEndDate, setRecurEndDate] = useState<Date>(()=>{
        const endDate = new Date(recurStartDate);
        endDate.setDate(recurStartDate.getDate() + 1);
        return endDate;
    });

    useEffect(() => {
        setCategory(type === 'Expense' ? expenseCategoryOptions.items[0].value : incomeCategoryOptions.items[0].value);
    }, [type]);

    return (
            <Fieldset.Root>
                <Fieldset.Content>
                    {/* Name */}
                    <Field.Root required>
                        <Field.Label>
                            Name
                            <Field.RequiredIndicator />
                        </Field.Label>
                        <Input placeholder="Buying groceries" />
                        <Field.ErrorText>Valid name of transaction is required. </Field.ErrorText>
                        <Field.HelperText>Enter the name of transaction here. </Field.HelperText>
                    </Field.Root>

                    {/* Ledger */}
                    <Field.Root required>
                        <Field.Label>
                            Ledger
                            <Field.RequiredIndicator />
                        </Field.Label>
                        {ledgerSelection(ledger, setLedger)}
                        <Field.ErrorText>Valid selection of ledger is required. </Field.ErrorText>
                        <Field.HelperText>Select a ledger for transaction here. </Field.HelperText>
                    </Field.Root>

                    {/* Type */}
                    <Field.Root required>
                        <Field.Label>
                            Type
                            <Field.RequiredIndicator />
                        </Field.Label>
                        {transactionTypeSegments(type, setType)}
                    </Field.Root>

                    {/* Account */}
                    <Field.Root required>
                        <Field.Label>
                            {type === 'Expense' ? 'From' : 'Into'} Account
                            <Field.RequiredIndicator />
                        </Field.Label>
                        {accountSelection(account, setAccount)}
                        <Field.ErrorText>Valid selection of ledger is required. </Field.ErrorText>
                        <Field.HelperText>Select a ledger for transaction here. </Field.HelperText>
                    </Field.Root>

                    {/* Amount */}
                    <HStack>
                        <Field.Root required>
                            <Field.Label>
                                Amount
                                <Field.RequiredIndicator />
                            </Field.Label>
                            <InputGroup>
                                <Input placeholder="100" />
                            </InputGroup>
                            <Field.ErrorText>Valid amount of transaction is required. </Field.ErrorText>
                            <Field.HelperText>Enter the amount of transaction here. </Field.HelperText>
                        </Field.Root>
                        <Box w={"100px"} mt={1}>
                            {currencySelection(currency, setCurrency)}
                        </Box>
                    </HStack>

                    {/* Category */}
                    <Field.Root required>
                        <Field.Label>
                            Category
                            <Field.RequiredIndicator />
                        </Field.Label>
                        {categorySelection(type === 'Expense', category, setCategory)}
                        <Field.ErrorText>Valid category of transaction is required. </Field.ErrorText>
                        <Field.HelperText>Enter the name of transaction here. </Field.HelperText>
                    </Field.Root>

                    {/* Date */}
                    <Field.Root required w={'full'}>
                        <Field.Label>
                            Date and Time
                            <Field.RequiredIndicator />
                        </Field.Label>
                        <DatePicker selected={transactionDate} onChange={(e) => { setTransactionDate(e!) }} customInput={<Input value={transactionDate.toDateString()} />} />
                        <Field.ErrorText>Valid date of transaction is required. </Field.ErrorText>
                        <Field.HelperText>Enter the date of transaction here. </Field.HelperText>
                    </Field.Root>

                    {/* isRecursive */}
                    <Switch.Root checked={isRecurrent} onCheckedChange={(e) => setIsRecurrent(e.checked)} >
                        <Switch.HiddenInput />
                        <Switch.Control />
                        <Switch.Label>Recurrent Transaction</Switch.Label>
                    </Switch.Root>

                    {
                        isRecurrent ?
                            (
                                <>
                                    {/* From Date */}
                                    <Field.Root required>
                                        <Field.Label>
                                            From
                                            <Field.RequiredIndicator />
                                        </Field.Label>
                                        <DatePicker selected={recurStartDate} onChange={(e) => { setRecurStartDate(e!) }} customInput={<Input value={recurStartDate.toDateString()} />} />
                                    </Field.Root>

                                    {/* Interval */}
                                    <HStack>
                                        <Field.Root required>
                                            <Field.Label>
                                                Interval
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <Input placeholder="30" />
                                            <Field.ErrorText>Please enter a valid interval</Field.ErrorText>
                                            <Field.HelperText>Enter the interval of recurrent transaction. </Field.HelperText>
                                        </Field.Root>

                                        <Box w={"150px"} mt={1}>
                                            {RecurrentInterval(recurrentIntervalUnit, setRecurrentIntervalUnit)}
                                        </Box>
                                    </HStack>

                                    {/* Has End Date */}
                                    <Checkbox.Root checked={hasRecurEndDate} onCheckedChange={(e) => { setHasRecurEndDate(!!e.checked) }}>
                                        <Checkbox.HiddenInput />
                                        <Checkbox.Control>
                                            <Checkbox.Indicator />
                                        </Checkbox.Control>
                                        <Checkbox.Label>Has End Date</Checkbox.Label>
                                    </Checkbox.Root>

                                    {/* End Date */}
                                    {hasRecurEndDate ?
                                        (<Field.Root required>
                                            <Field.Label>
                                                Until
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <DatePicker selected={recurEndDate} onChange={(e) => { setRecurEndDate(e!) }} startDate={recurStartDate} customInput={<Input value={recurEndDate.toDateString()} />} />
                                        </Field.Root>) : (<></>)
                                    }
                                </>

                            )
                            :
                            (
                                <>
                                </>
                            )
                    }
                </Fieldset.Content>
            </Fieldset.Root>
    )
}

export default CreateTransactionForm;