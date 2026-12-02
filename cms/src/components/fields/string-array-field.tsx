"use client";

import { Field, Textarea } from "@/coreui/field";

interface StringArrayFieldProps {
  label: string;
  description?: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}

export function StringArrayField({
  label,
  description,
  values,
  onChange,
  placeholder,
}: StringArrayFieldProps) {
  return (
    <Field
      label={label}
      description={description ?? "One value per line. Empty lines are ignored."}
    >
      <Textarea
        rows={4}
        value={values.join("\n")}
        placeholder={placeholder}
        onChange={(event) =>
          onChange(
            event.target.value
              .split("\n")
              .map((value) => value.trim())
              .filter(Boolean),
          )
        }
      />
    </Field>
  );
}
