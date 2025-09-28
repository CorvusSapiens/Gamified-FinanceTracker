import { Field, FieldRequiredIndicator, Fieldset, Flex, HStack, Group, Input, Select, Tag, type ListCollection, createListCollection, ProgressCircle, SegmentGroup, SegmentGroupIndicator, Button, Container, InputGroup, Wrap } from "@chakra-ui/react";
import { BsFillPersonFill, BsPeopleFill } from 'react-icons/bs';
import { FiSearch } from 'react-icons/fi';
import { Controller, useFormContext, type ControllerRenderProps } from "react-hook-form";
import { useEffect, useState } from 'react'
import { userAPI } from "@/service/api";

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

const LedgerTypeSegment = ({type} : {type: ControllerRenderProps}) => {
    return (
        <SegmentGroup.Root defaultValue={'personal'} value={type.value} onValueChange={(detail) => {type.onChange(detail.value)}}>
            <SegmentGroupIndicator />
            <SegmentGroup.Items items={
                            [
                                {
                                    value: 'personal',
                                    label: (
                                        <HStack>
                                            <BsFillPersonFill />
                                            Personal
                                        </HStack>
                                    )
                                },
                                {
                                    value: 'collab',
                                    label: (
                                        <HStack>
                                            <BsPeopleFill />
                                            Collaborated
                                        </HStack>
                                    )
                                }
                            ]
                        } />
        </SegmentGroup.Root>
    )
}

const CreateLedgerForm = ({ MockData, width }: { MockData? : any, width? :number }) => {
    const { register, control, formState: { errors }, watch, setValue } = useFormContext();
    const [currencyOptions, setCurrencyOptions] = useState<ListCollection>(createListCollection({ items: [{}] }));
    const [invitedUsers, setInvitedUsers] = useState<any>([]);
    const [inviteUserEmailInput, setInviteUserEmailInput] = useState("");
    const [invitedEmailInvalid, setInvitedEmailInvalid] = useState(false);
    const [isDataReady, setIsDataReady] = useState(false);

    const searchAndAddUser = async (email : string) => {
        if(MockData) {
            // console.log(1);
            const users:any[] = MockData.users;
            const emails:any[] = MockData.userEmails;
            if(emails.includes(email)){
                // const newInvitedUsers = [...invitedUsers];
                if(invitedUsers.find((item) => item.email === email)) return;
                setInvitedUsers([...invitedUsers, users.find((item) => item.email === email)]);
            } else {
                setInvitedEmailInvalid(true);
            }
        } else {
            if(invitedUsers.find((item) => item.email === email)) return;
            try {
                const response = await userAPI.createLedgerCheckInvitingUserAvailability(email);
                setInvitedUsers([...invitedUsers, response]);
                setInvitedEmailInvalid(false);
                setInviteUserEmailInput('');
            } catch (error) {
                setInvitedEmailInvalid(true);
            }
        }
    }

    const removeUser = (email : string) => {
        setInvitedUsers(invitedUsers.filter((item) => item.email !== email));
    }

    useEffect(() => {
        const prepareData = async() => {
            if (MockData) {
                setCurrencyOptions(createListCollection({ items: MockData.currencies }));
                setIsDataReady(true);
            } else {
                const context = await userAPI.getPreCreateLedgerContext();
                setCurrencyOptions(createListCollection({ items: context.currencies }));
                setIsDataReady(true);
            }
        }

        prepareData();
    }, [MockData])

    useEffect(() => {
        setValue('invitedUsers', invitedUsers);
    }, [invitedUsers])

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
        <div id="Create Ledger Form" className={`w-${width ? `[${width}px]` : 'full'} h-full`}>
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
                                required: 'Valid name for ledger is required. '
                            })
                        } placeholder="General" />
                        <Field.ErrorText>{`${errors.name?.message ?? "Valid and unique name for the new ledger is required. "}`}</Field.ErrorText>
                        <Field.HelperText>Give your new ledger a name. </Field.HelperText>
                    </Field.Root>

                    {/* Budget */}
                    <Flex gap={2}>
                        <Field.Root invalid={!!errors.budget}>
                            <Field.Label>
                                Budget
                            </Field.Label>
                            <Input {
                                ...register("budget")
                            } placeholder={"5000"} defaultValue={"0"}/>
                            <Field.ErrorText>{`${errors.budget?.message ?? "When setting a budget, please set a valid currency unit."}`}</Field.ErrorText>
                            <Field.HelperText>You can set a budget for this ledger. This is optional. </Field.HelperText>
                        </Field.Root>
                        <Field.Root w={"100px"} mt={"26px"} invalid={!!errors.currency}>
                            <Controller name="currency" control={control} defaultValue={currencyOptions.items.length > 0 ? currencyOptions.items[0].value : undefined} render={
                                ({ field }) =>
                                    (<CurrencySelection currencyOptions={currencyOptions} currency={field} />)
                            }/>
                            <Field.ErrorText>{`${errors.currency?.message ?? ''}`}</Field.ErrorText>
                        </Field.Root>
                    </Flex>

                    {/* isCollaborated */}
                    <Field.Root>
                        <Field.Label>Type</Field.Label>
                        <Controller name="type" control={control} defaultValue={"personal"} render={
                            ({ field }) => 
                            (<LedgerTypeSegment type={field}/>)
                        } />
                    </Field.Root>
                    
                    {/* Invite */}
                    {watch('type') === 'collab' ?
                     (
                        <Field.Root invalid={invitedEmailInvalid || !!errors.invitedUsers}>
                        <Field.Label>Invite</Field.Label>
                        <Group w={"full"} attached={true}>
                            <Input value={inviteUserEmailInput} onChange={(e) => {setInviteUserEmailInput(e.target.value); setInvitedEmailInvalid(false)}} placeholder="doe@ft.com"/>
                            <Button onClick={() => searchAndAddUser(inviteUserEmailInput)} variant={"surface"} colorPalette={invitedEmailInvalid ? "red" : "gray"}><FiSearch /></Button>
                        </Group>
                        {invitedEmailInvalid ?? (<Field.ErrorText>The email entered has not been signed up for Finance Tracker. </Field.ErrorText>)}
                        <Field.HelperText>Enter the emails of the users you want to invite here. Invitations will be sent once you confirm the creation of your ledger. </Field.HelperText>
                        <Wrap>
                            {
                                invitedUsers.map((item) => (
                                    <Tag.Root key={item.email} size={"lg"}>
                                        <Tag.Label>
                                            {item.email}
                                        </Tag.Label>
                                        <Tag.EndElement>
                                            <Tag.CloseTrigger onClick={() => removeUser(item.email)}/>
                                        </Tag.EndElement>
                                    </Tag.Root>
                                ))
                            }
                        </Wrap>
                        <Field.ErrorText>{`${errors.invitedUsers?.message ?? ''}`}</Field.ErrorText>
                    </Field.Root>
                     ) : (<></>)}
                    
                </Fieldset.Content>
            </Fieldset.Root>
        </div>
    )
}

export default CreateLedgerForm;