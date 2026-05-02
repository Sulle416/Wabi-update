import * as React from "react";
import { Control, FieldValues, Path } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Select, SelectContent, SelectTrigger, SelectValue } from "./select";

interface IconInputFieldProps<TFieldValues extends FieldValues>
  extends React.InputHTMLAttributes<HTMLInputElement> {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label?: string;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  children?: React.ReactNode[];
}

export function InputField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  startContent,
  endContent,
  children,
  ...inputProps
}: IconInputFieldProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && (
            <FormLabel className="text-xs font-semibold text-muted-foreground">
              {label}
            </FormLabel>
          )}
          {children ? (
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger>
                  {startContent}
                  <SelectValue placeholder={inputProps.placeholder} />
                </SelectTrigger>
              </FormControl>
              <SelectContent>{children}</SelectContent>
            </Select>
          ) : (
            <FormControl>
              <InputGroup className="">
                {startContent && (
                  <InputGroupAddon align="inline-start">
                    {startContent}
                  </InputGroupAddon>
                )}
                {endContent && (
                  <InputGroupAddon align="inline-end">
                    {endContent}
                  </InputGroupAddon>
                )}
                <InputGroupInput {...inputProps} {...field} />
              </InputGroup>
            </FormControl>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
