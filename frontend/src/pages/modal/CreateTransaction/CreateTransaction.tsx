import { ProgressCircle, Checkbox, createListCollection, Field, Fieldset, HStack, Input, Flex, SegmentGroup, SegmentGroupIndicator, Select, Switch, type ListCollection } from "@chakra-ui/react"
import { useEffect, useState } from "react";
import { Controller, useFormContext, type ControllerRenderProps } from "react-hook-form";
import { HiMiniArrowRightEndOnRectangle, HiMiniArrowRightStartOnRectangle } from 'react-icons/hi2';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"
import "../../../components/datepicker/datepicker.css"
import { BsFillPersonFill, BsPeopleFill } from 'react-icons/bs';
import { userAPI } from "@/service/api";
import { useCurrentLedger } from '@/service/currentLedgerContext'

const TransactionTypeSegments = ({ type }: { type: ControllerRenderProps }) => {
    return (
        <SegmentGroup.Root defaultValue={'Expense'} value={type.value} onValueChange={(detail) => {
            type.onChange(detail.value!);
        }}>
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

const LedgerSelection = ({ ledger, ledgerOptions }: { ledger: ControllerRenderProps, ledgerOptions: ListCollection }) => {
    // var selectedItem:{value: number; label: string; type: string} = {value:0, label:'-', type: 'personal'};
    // useEffect(()=>{
    //     selectedItem = ledgerOptions.items.find(item => item.value === ledger)!;
    // },[ledger]);
    return (
        <Select.Root collection={ledgerOptions} value={ledger ? [ledger.value] : []} onValueChange={(detail) => (ledger.onChange(detail.value[0]))}>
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
                                {item.type === 'personal' ? (<BsFillPersonFill />) : (<></>)}
                                {item.type === 'collab' ? (<BsPeopleFill />) : (<></>)}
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

const AccountSelection = ({ account, accountOptions }: { account: ControllerRenderProps, accountOptions: ListCollection }) => {
    // var selectedItem:{value: number; label: string; type: string} = {value:0, label:'-', type: 'personal'};
    // useEffect(()=>{
    //     selectedItem = ledgerOptions.items.find(item => item.value === ledger)!;
    // },[ledger]);
    return (
        <Select.Root collection={accountOptions} value={account.value ? [account.value] : []} onValueChange={(detail) => account.onChange(detail.value[0])}>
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

const CurrencySelection = ({ currency, currencyOptions }: { currency: ControllerRenderProps, currencyOptions: ListCollection }) => {
    return (
        <Select.Root collection={currencyOptions} value={currency.value ? [currency.value] : []} onValueChange={(detail) => currency.onChange(detail.value[0])}>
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

const CategorySelection = ({ isExpense, expenseCategoryOptions, incomeCategoryOptions, category }: { isExpense: boolean, expenseCategoryOptions: ListCollection, incomeCategoryOptions: ListCollection, category: ControllerRenderProps }) => {
    const categoryOptions = isExpense ? expenseCategoryOptions : incomeCategoryOptions;
    return (
        <Select.Root collection={categoryOptions} value={category.value ? [category.value] : []} onValueChange={(detail) => category.onChange(detail.value[0])}>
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

const RecurrentInterval = ({ unit }: { unit: ControllerRenderProps }) => {
    const intervalUnits = createListCollection({
        items: [
            { label: 'Day(s)', value: "0" },
            { label: 'Week(s)', value: "1" },
            { label: 'Month(s)', value: "2" },
            { label: 'Year(s)', value: "3" },
            { label: 'Decade(s)', value: "4" }
        ]
    });
    return (
        <Select.Root collection={intervalUnits} value={unit.value ? [unit.value] : []} onValueChange={(detail) => unit.onChange(detail.value[0])}>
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
                    {intervalUnits.items.map((item) => (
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

const CreateTransactionForm = ({ MockData, onDataReady }: { MockData?: any, onDataReady?: (isReady: boolean) => void }) => {
    const { currentLedgerId, currentLedgerData, isLoading } = useCurrentLedger();
    const { register, control, formState: { errors }, watch } = useFormContext();

    const [expenseCategoryOptions, setExpenseCategoryOptions] = useState<ListCollection>(createListCollection({ items: [{}] }));
    const [incomeCategoryOptions, setIncomeCategoryOptions] = useState<ListCollection>(createListCollection({ items: [{}] }));
    const [ledgerOptions, setLedgerOptions] = useState<ListCollection>(createListCollection({ items: [{}] }));
    const [accountOptions, setAccountOptions] = useState<ListCollection>(createListCollection({ items: [{}] }));
    const [currencyOptions, setCurrencyOptions] = useState<ListCollection>(createListCollection({ items: [{}] }));
    const [defaultLedger, setDefaultLedger] = useState<string>();
    const [defaultAccount, setDefaultAccount] = useState<string>();
    const [defaultCurrency, setDefaultCurrency] = useState<string>();
    const [defaultCategory, setDefaultCategory] = useState<string>();
    const [isDataReady, setIsDataReady] = useState(false);

    useEffect(() => {
        const prepareData = async () => {
            if (MockData) {
                setExpenseCategoryOptions(createListCollection({ items: MockData.expenseCategories }));
                setIncomeCategoryOptions(createListCollection({ items: MockData.incomeCategories }));
                setLedgerOptions(createListCollection({ items: MockData.ledgers }));
                setAccountOptions(createListCollection({ items: MockData.accounts }));
                setCurrencyOptions(createListCollection({ items: MockData.currencies }));
                setDefaultLedger("0");
                setDefaultCurrency("0");
                setDefaultAccount("0");
                setDefaultCategory("0");

                setIsDataReady(true);
            } else {
                if (currentLedgerData && !isLoading) {
                    setExpenseCategoryOptions(createListCollection({ items: currentLedgerData.expenseCategoryOptions }));
                    setIncomeCategoryOptions(createListCollection({ items: currentLedgerData.incomeCategoryOptions }));
                    setLedgerOptions(createListCollection({ items: [{ value: currentLedgerData.id.toString(), label: currentLedgerData.name }] }));
                    setAccountOptions(createListCollection({ items: currentLedgerData.accountOptions }));
                    setCurrencyOptions(createListCollection({ items: currentLedgerData.currencyOptions }));
                    setDefaultLedger(currentLedgerId?.toString());
                    setDefaultAccount(currentLedgerData.accountOptions[0]?.value);
                    setDefaultCategory(currentLedgerData.expenseCategoryOptions[0]?.value);
                    setDefaultCurrency(currentLedgerData.currencyOptions[0]?.value);

                    setIsDataReady(true);
                }
            }
        }

        prepareData();
    }, [MockData, currentLedgerId, currentLedgerData, isLoading]);

    useEffect(() => {
        onDataReady?.(isDataReady);
    }, [isDataReady, onDataReady]);


    if (!isDataReady) {
        return (
            <div className="flex flex-col p-20 gap-2 items-center">
                <ProgressCircle.Root value={null} size="lg">
                    <ProgressCircle.Circle>
                        <ProgressCircle.Track />
                        <ProgressCircle.Range />
                    </ProgressCircle.Circle>
                </ProgressCircle.Root>
                <h1>Preparing for you. Please hold. </h1>
            </div>
        )
    }

    return (
        <div id="New Transaction Form" className="w-full h-full ">
            <Fieldset.Root>
                <Fieldset.Content>
                    {/* Name */}
                    <Field.Root required invalid={!!errors.name}>
                        <Field.Label>
                            Name
                            <Field.RequiredIndicator />
                        </Field.Label>
                        <Input {
                            ...register('name', {
                                required: 'Valid name of transaction is required. '
                            })
                        } placeholder="Buying groceries" />
                        <Field.ErrorText>Valid name of transaction is required. </Field.ErrorText>
                        <Field.HelperText>Enter the name of transaction here. </Field.HelperText>
                    </Field.Root>

                    {/* Ledger */}
                    <Field.Root required invalid={!!errors.ledger}>
                        <Field.Label>
                            Ledger
                            <Field.RequiredIndicator />
                        </Field.Label>
                        <Controller 
                            name='ledger' 
                            control={control} 
                            rules={{ required: 'Please select a ledger' }} 
                            defaultValue={currentLedgerId ?? defaultLedger} 
                            render={({ field }) => (
                                <LedgerSelection 
                                    ledger={field} 
                                    ledgerOptions={ledgerOptions} 
                                    />
                                )} 
                            />
                        <Field.ErrorText>{`${errors.ledger?.message ?? 'Valid selection of ledger is required. '}`}</Field.ErrorText>
                        <Field.HelperText>Select a ledger for transaction here. </Field.HelperText>
                    </Field.Root>

                    {/* Type */}
                    <Field.Root required>
                        <Field.Label>
                            Type
                        </Field.Label>
                        <Controller name='type' control={control} rules={{ required: 'Please select a type' }} defaultValue={"Expense"} render={({ field }) => (<TransactionTypeSegments type={field} />)} />
                    </Field.Root>

                    {/* Account */}
                    <Field.Root required invalid={!!errors.account}>
                        <Field.Label>
                            {watch('type') === 'Expense' ? 'From' : 'Into'} Account
                            <Field.RequiredIndicator />
                        </Field.Label>
                        <Controller name='account' control={control} rules={{ required: 'Please select an account' }} defaultValue={defaultAccount} render={({ field }) => (<AccountSelection account={field} accountOptions={accountOptions} />)} />
                        <Field.ErrorText>{`${errors.account?.message ?? 'Valid selection of account is required. '}`}</Field.ErrorText>
                        <Field.HelperText>Select an account for transaction here. </Field.HelperText>
                    </Field.Root>

                    {/* Amount */}
                    <Flex gap={2}>
                        <Field.Root required invalid={!!errors.amount || !!errors.currency}>
                            <Field.Label>
                                Amount
                                <Field.RequiredIndicator />
                            </Field.Label>
                            <Input {...register('amount', { required: 'Valid amount required' })} placeholder="100" />
                            <Field.ErrorText>{`${errors.amount?.message ?? 'Valid amount and currency of transaction is required. '}`}</Field.ErrorText>
                            <Field.HelperText>Enter the amount and currency of transaction here. </Field.HelperText>
                        </Field.Root>
                        <Field.Root w={"100px"} mt={"26px"} invalid={!!errors.amount || !!errors.currency}>
                            <Controller name='currency' control={control} rules={{ required: 'Please select a type of currency' }} defaultValue={defaultCurrency} render={({ field }) => (<CurrencySelection currency={field} currencyOptions={currencyOptions} />)} />
                        </Field.Root>
                    </Flex>

                    {/* Category */}
                    <Field.Root required invalid={!!errors.category}>
                        <Field.Label>
                            Category
                            <Field.RequiredIndicator />
                        </Field.Label>
                        <Controller name='category' control={control} rules={{ required: 'Please select a category' }} defaultValue={defaultCategory} render={({ field }) => (<CategorySelection isExpense={watch('type') === 'Expense'} category={field} incomeCategoryOptions={incomeCategoryOptions} expenseCategoryOptions={expenseCategoryOptions} />)} />
                        <Field.ErrorText>{`${errors.category?.message ?? 'Valid category of transaction is required. '}`}</Field.ErrorText>
                        <Field.HelperText>Enter the name of transaction here. </Field.HelperText>
                    </Field.Root>

                    {/* Date */}
                    {(watch('isRecurrent') === false || watch('isRecurrent') === undefined) ?
                        (<Field.Root required w={'full'} invalid={!!errors.date}>
                            <Field.Label>
                                Date
                                <Field.RequiredIndicator />
                            </Field.Label>
                            <Controller name={'date'} control={control} render={({ field }) => (
                                <DatePicker selected={field.value} onChange={(e) => { field.onChange(e) }} customInput={<Input w={'full'}
                                    value={field.value} />} />
                            )}
                                defaultValue={new Date()} />
                            <Field.ErrorText>{`${errors.date?.message ?? 'Valid date of transaction is required. '}`}</Field.ErrorText>
                            <Field.HelperText>Enter the date of transaction here. </Field.HelperText>
                        </Field.Root>) : (<></>)
                    }

                    {/* isRecursive */}
                    <Controller name='isRecurrent' control={control} defaultValue={false} render={({ field }) => (
                        <Switch.Root checked={field.value} onCheckedChange={(e) => { field.onChange(e.checked); }} >
                            <Switch.HiddenInput />
                            <Switch.Control />
                            <Switch.Label>Recurrent Transaction</Switch.Label>
                        </Switch.Root>
                    )} />

                    {
                        watch('isRecurrent') ?
                            (
                                <>
                                    {/* From Date */}
                                    <Field.Root required invalid={!!errors.recurStartDate}>
                                        <Field.Label>
                                            From
                                            <Field.RequiredIndicator />
                                        </Field.Label>
                                        <Controller name={'recurStartDate'} control={control} rules={{
                                            required: {
                                                value: watch('isRecurrent'),
                                                message: 'Valid start date of recurrent transaction is required. '
                                            }
                                        }} render={({ field }) =>
                                            (<DatePicker selected={field.value} onChange={(e) => { field.onChange(e); }} customInput={<Input value={field.value} />} />)}
                                            defaultValue={(() => { return new Date(); })()} />
                                        <Field.ErrorText>{`${errors.recurStartDate?.message ?? ''}`}</Field.ErrorText>
                                    </Field.Root>

                                    {/* Interval */}
                                    <Flex gap={2}>
                                        <Field.Root required invalid={!!errors.interval || !!errors.unit}>
                                            <Field.Label>
                                                Interval
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <Input
                                                {...register('interval', {
                                                    required: {
                                                        value: watch('isRecurrent'),
                                                        message: 'Valid interval of recurrent transaction is required. '
                                                    }
                                                })}
                                                placeholder="30" />
                                            <Field.ErrorText>{`${errors.interval?.message ?? errors.intervalUnit?.message ?? 'Please enter a valid interval'}`}</Field.ErrorText>
                                            <Field.HelperText>Enter the interval of recurrent transaction. </Field.HelperText>
                                        </Field.Root>

                                        <Field.Root required invalid={!!errors.interval || !!errors.unit} w={"160px"} mt={"26px"} >
                                            <Controller name='unit' control={control} rules={{
                                                required: {
                                                    value: watch('isRecurrent'),
                                                    message: 'Valid unit of recurrent transaction is required. '
                                                }
                                            }} render={({ field }) => (<RecurrentInterval unit={field} />)} defaultValue={"0"} />
                                        </Field.Root>
                                    </Flex>

                                    {/* Has End Date */}
                                    <Controller name='hasEndDate' defaultValue={false} control={control} render={({ field }) => (
                                        <Checkbox.Root checked={field.value} onCheckedChange={(e) => { field.onChange(e.checked) }}>
                                            <Checkbox.HiddenInput />
                                            <Checkbox.Control>
                                                <Checkbox.Indicator />
                                            </Checkbox.Control>
                                            <Checkbox.Label>Has End Date</Checkbox.Label>
                                        </Checkbox.Root>
                                    )} />


                                    {/* End Date */}
                                    {watch('hasEndDate') ?
                                        (<Field.Root required invalid={!!errors.recurEndDate}>
                                            <Field.Label>
                                                Until
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <Controller name={'recurEndDate'} control={control} rules={{
                                                required: {
                                                    value: watch('isRecurrent') && watch('hasEndDate'),
                                                    message: 'Valid start date of recurrent transaction is required. '
                                                }
                                            }} render={({ field }) =>
                                            (<DatePicker selected={field.value} onChange={(e) => { field.onChange(e) }}
                                                minDate={(() => {
                                                    const date = new Date();
                                                    date.setDate(watch('recurStartDate').getDate() + 1);
                                                    return date;
                                                })()}
                                                customInput={<Input value={field.value} />} />)}
                                                defaultValue={(() => {
                                                    const date = new Date();
                                                    date.setDate(watch('recurStartDate').getDate() + 1);
                                                    return date;
                                                })()} />
                                            <Field.ErrorText>{`${errors.recurEndDate?.message ?? ''}`}</Field.ErrorText>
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
        </div>
    )
}

export default CreateTransactionForm;