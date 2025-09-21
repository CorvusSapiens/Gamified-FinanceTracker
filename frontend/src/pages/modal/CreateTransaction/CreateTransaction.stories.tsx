import type { Meta, StoryObj } from '@storybook/react-vite';
import { useForm, FormProvider } from 'react-hook-form';
import { action } from 'storybook/actions';

import CreateTransactionForm from './CreateTransaction';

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
  component: CreateTransactionForm,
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

const ledgerOptions = [
  { value: "0", label: 'My General', type: 'personal' },
  { value: "1", label: 'FT Inc.', type: 'collab' },
  { value: "2", label: 'Me & Chimi', type: 'collab' },
];

const accountOptions = [
  { value: "0", label: 'CBA Debit Card' },
  { value: "1", label: 'CBAC Credit Card' },
  { value: "2", label: 'Cash' },
];

const currencyOptions = [
  { value: '0', label: 'AUD' },
  { value: '1', label: 'USD' },
  { value: '2', label: 'CNY' },
];

const expenseCategoryOptions = [
  { value: '0', label: 'Shopping' },
  { value: '1', label: 'Entertainment' },
  { value: '2', label: 'Grocery' },
  { value: '3', label: 'Food' },
  { value: '4', label: 'Transport' },
  { value: '5', label: 'Health' },
  { value: '6', label: 'Others' },
];

const incomeCategoryOptions = [
  { value: '0', label: 'Salary' },
  { value: '1', label: 'Bonus' },
  { value: '2', label: 'Investment' },
  { value: '3', label: 'Others' },
];

const mockData = {
  expenseCategories: expenseCategoryOptions,
  incomeCategories: incomeCategoryOptions,
  ledgers: ledgerOptions,
  accounts: accountOptions,
  currencies: currencyOptions
}

export const Default: Story = {
  args: {
    MockData: mockData
  }
};