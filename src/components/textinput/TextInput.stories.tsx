import type { Meta, StoryFn } from "@storybook/react";
import { InputTextField } from "./TextInput";

export default {
    title: "inputs/InputTextField",
    component: InputTextField,
    argTypes: {
        onChange: { action: "changed" },
    },
} as Meta;

const Template: StoryFn = (args) => <InputTextField {...args} />;

export const Default = Template.bind({});
Default.args = {
    label: "Default Label",
    placeholder: "Enter text here",
};

export const WithError = Template.bind({});
WithError.args = {
    label: "Error Label",
    placeholder: "Enter text here",
    error: "This field is required",
};

export const WithValue = Template.bind({});
WithValue.args = {
    label: "With Value",
    value: "Pre-filled value",
    placeholder: "Enter text here",
};

export const WithLabelClassName = Template.bind({});
WithLabelClassName.args = {
    label: "With Label Class Name",
    labelClassName: "text-red-500",
    placeholder: "Enter text here",
};