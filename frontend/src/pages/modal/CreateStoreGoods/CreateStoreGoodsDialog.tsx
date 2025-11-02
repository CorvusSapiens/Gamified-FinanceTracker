import { Portal, Dialog, Button } from "@chakra-ui/react";
import { FormProvider, useForm } from "react-hook-form";
import CreateStoreGoods from "./CreateStoreGoods";
import { opsAPI } from "@/service/api";
import { StoreManagementContext } from "@/pages/ops/StoreManagement";
import { useContext } from "react";

const CreateStoreGoodsDialog = ({isOpen, setIsOpen} : {isOpen : boolean, setIsOpen: React.Dispatch<React.SetStateAction<boolean>>}) => {
    const methods = useForm({mode: "all"});
    const { fetchGoodsList } = useContext(StoreManagementContext)!;

    const handleSubmit = async(data: any) => {
        try {
            const formData = new FormData();
            formData.append("img", data.img);
            formData.append("info", new Blob([JSON.stringify({
                title: data.name,
                description: data.description,
                price: data.price
            })], {type: 'application/json'}));
            await opsAPI.uploadGoods(formData);
            setIsOpen(false);
            // Refresh the admin goods list after creating
            await fetchGoodsList();
            // Trigger event to refresh user-facing store as well
            console.log("Dispatching storeRefresh event after creating goods");
            window.dispatchEvent(new Event('storeRefresh'));
        } catch (error: any) {
            const errorResponseData = error.response?.data;
            if (errorResponseData) {
                methods.setError(errorResponseData.field, {message: errorResponseData.message});
            }
            console.error(error);
        }
    }

    const handleErrors = () => {
        // Handle form validation errors if needed
    }

    return (
        <FormProvider {...methods} >
            <Dialog.Root open={isOpen} onOpenChange={(open) => setIsOpen(open.open)} onExitComplete={()=>methods.reset()} scrollBehavior={"inside"} size={"md"}>
                <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                        <Dialog.Content>
                            <Dialog.Header>
                                <Dialog.Title>
                                    New Goods
                                </Dialog.Title>
                            </Dialog.Header>
                            <form id="new-goods" onSubmit={methods.handleSubmit(handleSubmit, handleErrors)} className="overflow-scroll" noValidate>
                                <Dialog.Body>
                                    <CreateStoreGoods />
                                </Dialog.Body>
                            </form>
                            <Dialog.Footer>
                                <Dialog.ActionTrigger asChild>
                                    <Button>Cancel</Button>
                                </Dialog.ActionTrigger>
                                <Button type={"submit"} form='new-goods'>Submit</Button>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </FormProvider>
    )
}

export default CreateStoreGoodsDialog;