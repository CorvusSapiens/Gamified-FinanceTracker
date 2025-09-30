import { Field, FieldRequiredIndicator, Fieldset, Flex, HStack, Group, Input, Select, Tag, type ListCollection, createListCollection, ProgressCircle, SegmentGroup, SegmentGroupIndicator } from "@chakra-ui/react";
import { Controller, useFormContext, type ControllerRenderProps } from "react-hook-form";
import { useEffect, useState } from 'react'
import { userAPI } from "@/service/api";
import { BsFillPersonFill, BsPeopleFill } from "react-icons/bs";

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

// 只有卡和非卡的分类吗？
// const AccountTypeSelection = ({ accountType, accountTypeOptions }: { accountType: ControllerRenderProps, accountTypeOptions: ListCollection }) => {
//     return (
//         <Select.Root collection={accountTypeOptions} value={accountType.value ? [accountType.value] : []} onValueChange={(detail) => accountType.onChange(detail.value[0])}>
//             <Select.HiddenSelect />
//             <Select.Control>
//                 <Select.Trigger>
//                     <Select.ValueText />
//                 </Select.Trigger>
//                 <Select.IndicatorGroup>
//                     <Select.Indicator />
//                 </Select.IndicatorGroup>
//             </Select.Control>
//             <Select.Positioner>
//                 <Select.Content>
//                     {accountTypeOptions.items.map((item) => (
//                         <Select.Item key={item.value} item={item}>
//                             <HStack>
//                                 {item.label}
//                             </HStack>
//                             <Select.ItemIndicator />
//                         </Select.Item>
//                     ))}
//                 </Select.Content>
//             </Select.Positioner>
//         </Select.Root>
//     );
// }

const AccountTypeSegment = ({type} : {type: ControllerRenderProps}) => {
    return (
        <SegmentGroup.Root defaultValue={'personal'} value={type.value} onValueChange={(detail) => {type.onChange(detail.value)}}>
            <SegmentGroupIndicator />
            <SegmentGroup.Items items={
                            [
                                {
                                    value: 'card',
                                    label: (
                                        <HStack>
                                            Card
                                        </HStack>
                                    )
                                },
                                {
                                    value: 'other',
                                    label: (
                                        <HStack>
                                            Other
                                        </HStack>
                                    )
                                }
                            ]
                        } />
        </SegmentGroup.Root>
    )
}

const CreateAccountForm = ({ MockData, width }: { MockData? : any, width? :number }) => {
    const { register, control, formState: { errors }, watch, setValue } = useFormContext();
    const [currencyOptions, setCurrencyOptions] = useState<ListCollection>(createListCollection({ items: [{}] }));
    // const [accountTypeOptions, setAccountTypeOptions] = useState<ListCollection>(createListCollection({ items: [{}] }));
    const [isDataReady, setIsDataReady] = useState(false);

    useEffect(() => {
        const prepareData = async() => {
            // setAccountTypeOptions(createListCollection({ items: MockData.accountTypeOptions }));
            if (MockData) {
                setCurrencyOptions(createListCollection({ items: MockData.currencies }));
                setIsDataReady(true);
            } else {
                const context = await userAPI.getPreCreateAccountContext();
                setCurrencyOptions(createListCollection({ items: context.currencies }));
                setIsDataReady(true);
            }
        }

        prepareData();
    }, [MockData])

    if(!isDataReady) {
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
        <div id="Create Account Form" className={`w-${width ? `[${width}px]` : 'full'} h-full`}>
            <Fieldset.Root>
                <Fieldset.Content>
                    {/* Name */}
                    <Field.Root required invalid={!!errors.name}>
                        <Field.Label>
                            Name
                            <FieldRequiredIndicator />
                        </Field.Label>
                        <Input {
                            ...register("name", {
                                required: 'Valid name for Account is required. '
                            })
                        } placeholder="General" />
                        <Field.ErrorText>{`${errors.name?.message ?? "Valid and unique name for the new account is required. "}`}</Field.ErrorText>
                        <Field.HelperText>Give your new Account a name. </Field.HelperText>
                    </Field.Root>

                    {/* balance */}
                    <Flex gap={2}>
                        <Field.Root invalid={!!errors.balance}>
                            <Field.Label>
                                Balance
                            </Field.Label>
                            <Input {
                                ...register("balance", {
                                    required: 'Please enter a balance. '
                                })
                            } placeholder={"5000"}/>
                            <Field.ErrorText>{`${errors.balance?.message ?? "When setting a balance, please set a valid currency unit."}`}</Field.ErrorText>
                            <Field.HelperText>Please set a balance for this Account.</Field.HelperText>
                        </Field.Root>
                        <Field.Root w={"100px"} mt={"26px"} invalid={!!errors.currency}>
                            <Controller name="currency" control={control} defaultValue={currencyOptions.items.length > 0 ? currencyOptions.items[0].value : undefined} render={
                                ({ field }) =>
                                    (<CurrencySelection currencyOptions={currencyOptions} currency={field} />)
                            }/>
                            <Field.ErrorText>{`${errors.currency?.message ?? ''}`}</Field.ErrorText>
                        </Field.Root>
                    </Flex>

                    {/* isCard */}
                    <Field.Root>
                        <Field.Label>Type</Field.Label>
                        <Controller name="type" control={control} defaultValue={"other"} render={
                            ({ field }) => 
                            (<AccountTypeSegment type={field}/>)
                        } />
                    </Field.Root>
                    
                    {/* Card */}
                    {watch('type') === 'card' ?
                     (
                        <Field.Root required invalid={!!errors.cardNumber}>
                            <Field.Label>
                                Card Number
                                <FieldRequiredIndicator />
                            </Field.Label>
                            <Input {
                                ...register("cardNumber", {
                                    required: 'Valid cardNumber for this account is required. '
                                })
                            }/>
                            <Field.ErrorText>{`${errors.cardNumber?.message ?? "Valid card number for the new account is required. "}`}</Field.ErrorText>
                            <Field.HelperText>Enter the card number of this card. </Field.HelperText>
                        </Field.Root>
                     ) : (<></>)}
                    
                </Fieldset.Content>
            </Fieldset.Root>
        </div>
    )
}

export default CreateAccountForm;