import type { Meta, StoryObj } from '@storybook/react-vite';
import { useForm, FormProvider } from 'react-hook-form';
import { action } from 'storybook/actions';

import CreateStoreGoods from './CreateStoreGoods';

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
  component: CreateStoreGoods,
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

export const Default: Story = {
  args: {

  }
};