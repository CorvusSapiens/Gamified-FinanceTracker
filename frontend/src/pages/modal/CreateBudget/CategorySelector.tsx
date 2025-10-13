import { Field, Select, Portal, Button, type ListCollection } from "@chakra-ui/react";


interface CategorySelectorProps {
  categories: any;
  categoryOptions?: ListCollection;
  errorText?: string;
}

const CategorySelector = ({ categories, categoryOptions, errorText }: CategorySelectorProps) => {
  return (
    <Field.Root>
      <Field.Label>Category</Field.Label>


      <Select.Root
        collection={categoryOptions}

        value={categories.value ? [categories.value] : []}


        onValueChange={(detail) => {
          categories.onChange(detail.value[0]);
          categories.onBlur();
        }}
      >
        <Select.HiddenSelect />
        <Select.Control>

          <Select.Trigger asChild>
            <Button variant="outline" size="sm">

              <Select.ValueText placeholder="Select Category" />
            </Button>
          </Select.Trigger>


          <Select.IndicatorGroup>
            <Select.Indicator />
          </Select.IndicatorGroup>
        </Select.Control>


        
          <Select.Positioner portal="false">
            <Select.Content maxH="200px" minW="10rem" overflowY="auto">

              {categoryOptions.items.map((item) => (
                <Select.Item key={item.value} item={item}>
                  {item.label}
                  <Select.ItemIndicator />
                </Select.Item>
              ))}
            </Select.Content>
          </Select.Positioner>
      </Select.Root>

      <Field.ErrorText>{errorText}</Field.ErrorText>
    </Field.Root>
  );
};

export default CategorySelector;