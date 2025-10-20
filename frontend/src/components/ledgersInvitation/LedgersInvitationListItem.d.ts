type LedgersInvitationListItemData = {
    id?: number;
    inviter: string;
    ledgerName: string;
    inviteTime: string;
    permission: string;
    status: string;
};
declare const LedgersInvitationListItem: ({ data }: {
    data: LedgersInvitationListItemData;
}) => import("react/jsx-runtime").JSX.Element;
export default LedgersInvitationListItem;
export type { LedgersInvitationListItemData };
