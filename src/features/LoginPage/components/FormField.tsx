import React from "react";
import Label from "../../../components/ui/Label";
import ErrorMessage from "../../../components/ui/ErrorMessage";

type FormFieldProps = {
  label: string;
  input: React.ReactNode;
  error?: string;
};

const FormField: React.FC<FormFieldProps> = ({ label, input, error }) => {
  return (
    <div style={{ marginBottom: "16px" }}>
      <Label htmlFor={label} text={label} />
      {input}
      <ErrorMessage message={error} />
    </div>
  );
};

export default FormField;
