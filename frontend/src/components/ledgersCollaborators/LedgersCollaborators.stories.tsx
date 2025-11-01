import type { Meta, StoryObj } from '@storybook/react-vite';

import LedgersCollaborators from './LedgersCollaborators';
import type { LedgerCollaborator } from './LedgersCollaborators';
import { LedgersContext } from '@/pages/Ledgers';

const mockdata:LedgerCollaborator[] = [
    {
        username: "chimi",
        permission: "Owner",
        invitationStatus: "",
        manageable: false
    }, 
    {
        username: "chii",
        permission: "EDITABLE",
        invitationStatus: "ACTIVE",
        manageable: true
    },
    {
        username: "hachi",
        permission: "READONLY",
        invitationStatus: "PENDING",
        manageable: true
    },
    {
        username: "usagi",
        permission: "READONLY",
        invitationStatus: "DECLINE",
        manageable: true
    }
]

const contextValue = {
    fetchLedgerList: async() => {},
    fetchInvitationList: async() => {},
    fetchBadge: async() => {},
    invitationList: [],
    invitationBadge: 0,
    selectedLedger: 0,
    setSelectedLedger: async()=>{},
    openInviteUserDialog: false,
    setOpenInviteUserDialog: async()=>{},
    fetchCurrentLedgerCollaborators: async() => {},
    currentLedgerCollaborators: mockdata
}

const Wrapper = ({children}:{children:React.ReactNode})=>{
  return(
    <LedgersContext value={contextValue}>
      {children}
    </LedgersContext>
  )
}

const meta = {
  component: LedgersCollaborators,
  parameters: {
    layout: "centered"
  },
  decorators:[
    (Story, context) => {
      return(
        <Wrapper>
          <Story {...context} />
        </Wrapper>
      )
    }
  ]
}
export default meta;

type Story = StoryObj<typeof meta>;



export const Default : Story = {
    args:{
        mockdata: mockdata
    }
}