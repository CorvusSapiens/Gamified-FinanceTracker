import type { Meta, StoryObj } from '@storybook/react-vite';
import { useForm, FormProvider } from 'react-hook-form';
import { action } from 'storybook/actions';

import CreateAccountForm from './CreateAccount';
import { createListCollection } from '@chakra-ui/react';

const FormWrapper = ({ children, onSubmit }: { children: React.ReactNode; onSubmit?: (data: any) => void }) => {
  const methods = useForm({mode: "all"});

  const handleSubmit = (data: any) => {
    console.log('Form submitted:', data);
    onSubmit?.(data);
  };

  const handleError = (errors: any) => {
    console.log('❌ ERROR - Form validation failed:', errors);
    console.log('📊 Current form values:', methods.getValues());
    console.log('📋 Form state:', {
      isValid: methods.formState.isValid,
      isDirty: methods.formState.isDirty,
      submitCount: methods.formState.submitCount
    });
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(handleSubmit, handleError)} noValidate>
        {children}
        <div style={{ marginTop: '20px', padding: '10px', background: '#f5f5f5' }}>
          <button type="submit">Submit Form</button>
          <button type="button" onClick={() => methods.reset()}>Reset</button>
        </div>
      </form>
    </FormProvider>
  );
};

const meta = {
  component: CreateAccountForm,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story, context) => {
      return (
        <FormWrapper onSubmit={action('form-submitted')}>
          <Story {...context} />
        </FormWrapper>
      )
    }
  ]
};

export default meta;

type Story = StoryObj<typeof meta>;

const Options = [
    {
        value: 0,
        label: "Cash"
    },
    {
        value: 1,
        label: "Credit card"
    },
    {
        value: 2,
        label: "Other"
    }
]

const Currencies = [
    {
        value: "au",
        label: "AUD"
    }, 
    {
        value: "us",
        label: "USD"
    },
    {
        value: "cn",
        label: "CNY"
    }
]

const mockData = {
  accountTypeOptions: Options,
  currencies: Currencies,
}

export const Default: Story = {
  args: {
    MockData: mockData,
    width: 300
  }
};