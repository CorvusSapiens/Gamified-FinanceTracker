// ThemePicker.v3.tsx
import * as React from "react";
import {
  Box, Text, Flex, Icon, RadioGroup, Card, AspectRatio,
  HStack,
  RadioCard, Image,
  Grid,
  VStack
} from "@chakra-ui/react";
import { FaCheckCircle } from "react-icons/fa";
import { API_CONFIG } from "@/config/api";

type ThemeOption = {
  id: string;
  name: string;
  bgGradient?: string;
  preview?: string;
};

export function ThemePicker({
    options
}: {
  value?: string;
  options: ThemeOption[];
}) {
  return (
    <RadioCard.Root defaultValue={String(options[0]?.id ?? '')}>
        <RadioCard.Label>Select theme</RadioCard.Label>

        <Grid templateColumns="repeat(auto-fit, minmax(200px, max-content))" gap="4" justifyContent="start">
            {options.map((theme) => (
            <RadioCard.Item key={theme.id} value={String(theme.id)} asChild>
                <Box
                w="220px"
                h="220px"
                p="3"
                borderRadius="lg"
                position="relative"
                overflow="hidden"
                as="label" 
                >
                <RadioCard.ItemHiddenInput />

                <RadioCard.ItemControl asChild>
                    <Box position="absolute" right="3">
                    <RadioCard.ItemIndicator />
                    </Box>
                </RadioCard.ItemControl>
                <RadioCard.ItemContent asChild>
                    <VStack w="full" h="full" gap="2">
                    <Image
                        src={theme.preview}
                        alt={theme.name}
                        w="full"
                        h="140px"
                        objectFit="cover"
                        borderRadius="md"
                    />
                    <RadioCard.ItemText fontWeight="semibold">
                        {theme.name}
                    </RadioCard.ItemText>
                    </VStack>
                </RadioCard.ItemContent>
                </Box>
            </RadioCard.Item>
            ))}
        </Grid>
    </RadioCard.Root>
  );
}
