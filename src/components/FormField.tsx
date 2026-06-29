import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface BaseFieldProps {
  label: string;
  helper?: string;
}

type InputFieldProps = BaseFieldProps &
  InputHTMLAttributes<HTMLInputElement> & {
    multiline?: false;
  };

type TextareaFieldProps = BaseFieldProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    multiline: true;
  };

type FormFieldProps = InputFieldProps | TextareaFieldProps;

export default function FormField({ label, helper, multiline, ...props }: FormFieldProps) {
  const id = props.id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className="block" htmlFor={id}>
      <span className="mb-1 block text-xs font-black uppercase tracking-normal text-neutral-600">{label}</span>
      {multiline ? (
        <textarea
          {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          id={id}
          className="min-h-24 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-andys-black outline-none transition focus:border-andys-green focus:ring-4 focus:ring-andys-green/15"
        />
      ) : (
        <input
          {...(props as InputHTMLAttributes<HTMLInputElement>)}
          id={id}
          className="h-11 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-andys-black outline-none transition focus:border-andys-green focus:ring-4 focus:ring-andys-green/15"
        />
      )}
      {helper ? <span className="mt-1 block text-xs font-medium text-neutral-500">{helper}</span> : null}
    </label>
  );
}
