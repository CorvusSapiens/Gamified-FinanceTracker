import { Box, createListCollection, Field, Fieldset, Flex, HStack, Input, InputGroup, Portal, SegmentGroup, SegmentGroupIndicator, Select, Switch } from "@chakra-ui/react"
import { useEffect, useState } from "react";
import { HiMiniArrowRightEndOnRectangle, HiMiniArrowRightStartOnRectangle } from 'react-icons/hi2';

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

const CreateTransactionForm = () => {
    const [type, setType] = useState<'Expense' | 'Income'>('Expense');
    const [currency, setCurrency] = useState<string>(currencyOptions.items[0].value);
    const [category, setCategory] = useState<string>(type === 'Expense' ? expenseCategoryOptions.items[0].value : incomeCategoryOptions.items[0].value);
    const [isRecurrent, setIsRecurrent] = useState<boolean>(false);

    useEffect(() => {
        setCategory(type === 'Expense' ? expenseCategoryOptions.items[0].value : incomeCategoryOptions.items[0].value);
    }, [type]);

    return (
        <>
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

                    {/* Type */}
                    <Field.Root required>
                        <Field.Label>
                            Type
                            <Field.RequiredIndicator />
                        </Field.Label>
                        {transactionTypeSegments(type, setType)}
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
                        <Box w={"100px"}>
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
                    <Field.Root required>
                        <Field.Label>
                            Date and Time
                            <Field.RequiredIndicator />
                        </Field.Label>
                        <Input placeholder='Date and Time' />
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
        </>
    )
}

export default CreateTransactionForm;