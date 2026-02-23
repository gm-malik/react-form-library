interface InputWrapperProps {
    label?: string;
    error?: string;
    children: React.ReactNode;
    labelClassName?: string;
    errorClassName?: string;
    wrapperClassName?: string;
}

export const InputWrapper: React.FC<InputWrapperProps> = ({
    label, error, children, labelClassName, errorClassName, wrapperClassName,
}) => {
    return (
        <div className={`flex flex-col gap-1 ${wrapperClassName}`}>
            {label && <label className={`${labelClassName}`}>{label}</label>}
            {children}
            {error && <small className={`p-error ${errorClassName}`}>{error}</small>}
        </div>
    );
}