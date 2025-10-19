import { Field, FieldRequiredIndicator, Fieldset, Image, Input, InputGroup, Textarea, VStack, Text, Box } from "@chakra-ui/react"
import { useRef, useState } from "react";
import { useFormContext } from "react-hook-form";

const CreateStoreGoods = () => {
    const { register, control, formState: { errors }, watch, setValue } = useFormContext();
    const [preview, setPreview] = useState<string>();
    const fileInputRef = useRef(null);

    const imgValue = watch('img');
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                return;
            }

            const url = URL.createObjectURL(file);
            setPreview(url);

            setValue('img', file, { shouldValidate: true });
        }
    };

    return (
        <div>
            <Fieldset.Root>
                <Fieldset.Content>
                    {/* Name */}
                    <Field.Root required invalid={!!errors.name}>
                        <Field.Label>
                            Name
                            <FieldRequiredIndicator />
                        </Field.Label>
                        <Input {
                            ...register('name', {
                                required: 'Valid name for new goods is required. '
                            })
                        } placeholder="New Goods" />
                        <Field.ErrorText>{`${errors.name?.message ?? "Valid name for a new goods is required. "}`}</Field.ErrorText>
                        <Field.HelperText>The name for the new goods. </Field.HelperText>
                    </Field.Root>

                    {/* Description */}
                    <Field.Root required invalid={!!errors.description}>
                        <Field.Label>
                            Description
                            <FieldRequiredIndicator />
                        </Field.Label>
                        <Textarea {
                            ...register('description', {
                                required: 'Valid description for new goods is required. '
                            })
                        } placeholder="The new goods is good. Also, it is new. " />
                        <Field.ErrorText>{`${errors.description?.message ?? "Valid description for a new goods is required. "}`}</Field.ErrorText>
                        <Field.HelperText>The description for the new goods. </Field.HelperText>
                    </Field.Root>

                    {/* Image */}
                    <Field.Root required invalid={!!errors.img}>
                        <Field.Label>
                            Image
                            <FieldRequiredIndicator />
                        </Field.Label>
                        <Input
                            type="file"
                            accept="image/*"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            display="none"
                        />

                        <Box
                            onClick={() => fileInputRef.current?.click()}
                            cursor="pointer"
                            border="2px dashed"
                            borderColor={errors.img ? "red.300" : "gray.300"}
                            borderRadius="md"
                            p={4}
                            minW="200px"
                            aspectRatio="square"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            _hover={{ borderColor: "gray.600", bg: "gray.50" }}
                            transition="all 0.2s"
                        >
                            {preview ? (
                                <Image
                                    src={preview}
                                    alt="Goods Image"
                                    maxW="100%"
                                    maxH="100%"
                                    objectFit="cover"
                                    borderRadius="md"
                                />
                            ) : (
                                <VStack gap={2}>
                                    <Text color="gray.500">Click to upload image</Text>
                                    <Text fontSize="sm" color="gray.400">
                                        JPG, PNG, GIF
                                    </Text>
                                </VStack>
                            )}
                        </Box>

                        <input
                            type="hidden"
                            {...register('img', {
                                required: 'Valid image for new goods is required.'
                            })}
                        />

                        <Field.ErrorText>{`${errors.img?.message ?? "Valid image for a new goods is required. "}`}</Field.ErrorText>
                        <Field.HelperText>The image for the new goods. </Field.HelperText>
                    </Field.Root>

                    {/* Price */}
                    <Field.Root required invalid={!!errors.price}>
                        <Field.Label>
                            Price
                            <FieldRequiredIndicator />
                        </Field.Label>
                        <InputGroup startElement={
                            <div className="h-4 aspect-square rounded-full outline-1 outline-gray-400 select-none bg-slate-200 flex flex-col items-center justify-center">
                                <h3 className="!text-xs text-gray-600">
                                    T
                                </h3>
                            </div>}>
                            <Input {
                                ...register('price', {
                                    required: 'Valid price for new goods is required. '
                                })
                            } placeholder="20" />
                        </InputGroup>
                        <Field.ErrorText>{`${errors.price?.message ?? "Valid price for a new goods is required. "}`}</Field.ErrorText>
                        <Field.HelperText>The price for the new goods. </Field.HelperText>
                    </Field.Root>
                </Fieldset.Content>
            </Fieldset.Root>
        </div>
    )
}

export default CreateStoreGoods;