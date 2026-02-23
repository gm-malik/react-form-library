import { InputText } from "primereact/inputtext";
import React from "react";
import { InputWrapper } from "../inputwrapper/InputWrapper";
import "./TextInput.css"

interface Props {
    label?: string;
    value?: string;
    onChange?: (value: string) => void;
    error?: string;
    placeholder?: string;
    labelClassName?: string;
    errorClassName?: string;
    wrapperClassName?: string;
    inputClassName?: string;
}

export const InputTextField: React.FC<Props> = ({
    label,
    value,
    onChange,
    error,
    placeholder,
    labelClassName,
    errorClassName,
    wrapperClassName,
    inputClassName,
}) => {
    return (
        <InputWrapper label={label} error={error} labelClassName={labelClassName} errorClassName={errorClassName} wrapperClassName={wrapperClassName}>
            <InputText
                value={value}
                placeholder={placeholder}
                onChange={(e: any) => onChange?.(e.target.value)}
                className={`
                    rhl-text-input
                ${error ? 'rhl-invalid' : ''} ${inputClassName}`}
            />
        </InputWrapper>
    );
};
