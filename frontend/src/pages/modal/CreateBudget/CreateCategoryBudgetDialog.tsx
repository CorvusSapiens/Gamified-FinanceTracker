import { FormProvider, useForm, Controller } from "react-hook-form";
import { Button, Dialog, Portal, Field, Input, Stack,Flex,createListCollection, type ListCollection } from "@chakra-ui/react";
import { userAPI } from "@/service/api";
import CategorySelector from "./CategorySelector";
import { useMemo } from 'react';

const DEFAULT_EXPENSE_CATEGORIES = [
    { id: 1, name: "Shopping" },
    { id: 2, name: "Entertainment" },
    { id: 3, name: "Grocery" },
    { id: 4, name: "Food" },
    { id: 5, name: "Rent" },
    { id: 6, name: "Loan" },
    { id: 7, name: "Debt" },
    { id: 8, name: "Others" }
    
];


interface CreateCategoryBudgetProps {
  isOpen: boolean;
  onClose: () => void;
  ledgerId?: number;
  onSuccess?: () => void;
}


const CreateCategoryBudgetDialog = ({ isOpen, onClose, ledgerId, onSuccess }: CreateCategoryBudgetProps) => {
  
  const availbleCategories = DEFAULT_EXPENSE_CATEGORIES;
  
  const methods = useForm({
    mode: "all",
    defaultValues: {
      categoryId: availbleCategories.length > 0 ? availbleCategories[0].id.toString() : undefined,
      budget: "",
    },
  });

  const handleSubmit = async (data: any) => {
    try {
      await userAPI.updateCategoryBudget(ledgerId, Number(data.categoryId), Number(data.budget));
      if (onSuccess) onSuccess();
      onClose();
    } catch (error) {
      console.error("Failed to create category budget", error);
    }
  };

  const categoryOptions: ListCollection = useMemo(() => {
    return createListCollection({
      items: availbleCategories.map(c => ({
        value: c.id.toString(),
        label: c.name
      }))
  });
}, [availbleCategories]);


  return (
    <FormProvider {...methods}>
      <Dialog.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()} size="md">
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title>New Category Budget</Dialog.Title>
              </Dialog.Header>


              <form id="new-category-budget" onSubmit={methods.handleSubmit(handleSubmit)}>
                <Dialog.Body>
                  <Flex>
                  <Stack gap={4}>

                    <Field.Root>
                      <Field.Label>Budget</Field.Label>
                      <Input
                        type="number"
                        placeholder="Enter budget amount"
                        {...methods.register("budget", { required: "Budget is required" })}
                      />
                      <Field.ErrorText>{methods.formState.errors.budget?.message?.toString()}</Field.ErrorText>
                    </Field.Root>
                    <Controller
                      name="categoryId"
                      control={methods.control}
                      rules={{ required: "Please select a category" }}
                      render={({ field }) => (
                        <CategorySelector
                          categories={field}
                          categoryOptions={categoryOptions}
                          errorText={methods.formState.errors.categoryId?.message?.toString()}
                        />
                      )}
                    />
                  </Stack>
                  </Flex>
                </Dialog.Body>

                <Dialog.Footer>
                  <Dialog.ActionTrigger asChild>
                    <Button variant="ghost">Cancel</Button>
                  </Dialog.ActionTrigger>
                  <Button type="submit" form="new-category-budget" colorScheme="blue">
                    Save
                  </Button>
                </Dialog.Footer>
              </form>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </FormProvider>
  );
};

export default CreateCategoryBudgetDialog;
