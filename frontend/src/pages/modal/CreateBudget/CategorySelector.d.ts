import { type ListCollection } from "@chakra-ui/react";
interface CategorySelectorProps {
    categories: any;
    categoryOptions?: ListCollection;
    errorText?: string;
}
declare const CategorySelector: ({ categories, categoryOptions, errorText }: CategorySelectorProps) => import("react/jsx-runtime").JSX.Element;
export default CategorySelector;
