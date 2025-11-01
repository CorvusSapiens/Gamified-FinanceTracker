import { Controller, useFormContext, type ControllerRenderProps } from "react-hook-form";
import { useEffect, useState } from 'react';
import { userAPI } from "@/service/api";
import { FiSearch } from 'react-icons/fi';
import { Button, Field, Fieldset, Group, Input, Tag, Wrap } from "@chakra-ui/react";

const InviteCollaborator = ({ ledgerId, width }: { ledgerId: number, width?: number }) => {
    const { register, control, formState: { errors }, watch, setValue } = useFormContext();
    const [invitedUsers, setInvitedUsers] = useState<string[]>([]);
    const [inviteUserEmailInput, setInviteUserEmailInput] = useState("");
    const [invitedEmailInvalid, setInvitedEmailInvalid] = useState(false);

    const searchAndAddUser = async (email: string, ledgerId: number) => {
        if (invitedUsers.find((item: string) => item === email)) return;
        try {
            const response: string = await userAPI.existingLedgerCheckInvitingUserAvailability(email, ledgerId);
            setInvitedUsers([...invitedUsers, response]);
            setInvitedEmailInvalid(false);
            setInviteUserEmailInput('');
        } catch (error) {
            setInvitedEmailInvalid(true);
        }
    }

    const removeUser = (email: string) => {
        setInvitedUsers(invitedUsers.filter((item) => item !== email));
    }

    useEffect(() => {
        setValue('invitedUsers', invitedUsers);
    }, [invitedUsers])

    return (
        <div id="Invite User Form" className={`w-${width ? `[${width}px]` : 'full'} h-full`}>
            <Fieldset.Root>
                <Fieldset.Content>
                    <Field.Root invalid={invitedEmailInvalid || !!errors.invitedUsers}>
                        <Field.Label>Invite</Field.Label>
                        <Group w={"full"} attached={true}>
                            <Input value={inviteUserEmailInput} onChange={(e) => { setInviteUserEmailInput(e.target.value); setInvitedEmailInvalid(false) }} placeholder="doe@ft.com" />
                            <Button onClick={() => searchAndAddUser(inviteUserEmailInput, ledgerId)} variant={"surface"} colorPalette={invitedEmailInvalid ? "red" : "gray"}><FiSearch /></Button>
                        </Group>
                        {invitedEmailInvalid ?? (<Field.ErrorText>The email entered has not been signed up for Finance Tracker. </Field.ErrorText>)}
                        <Field.HelperText>Enter the emails of the users you want to invite here. Invitations will be sent once you confirm the creation of your ledger. </Field.HelperText>
                        <Wrap>
                            {
                                invitedUsers.map((item, index) => (
                                    <Tag.Root key={index} size={"lg"}>
                                        <Tag.Label>
                                            {item}
                                        </Tag.Label>
                                        <Tag.EndElement>
                                            <Tag.CloseTrigger onClick={() => removeUser(item)} />
                                        </Tag.EndElement>
                                    </Tag.Root>
                                ))
                            }
                        </Wrap>
                        <Field.ErrorText>{`${errors.invitedUsers?.message ?? ''}`}</Field.ErrorText>
                    </Field.Root>
                </Fieldset.Content>
            </Fieldset.Root>
        </div>
    )
}

export default InviteCollaborator;