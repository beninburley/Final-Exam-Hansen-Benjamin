import React, { useState } from "react";
import { TextInput } from "./textInput";
import { todoStatus } from "../types/types";

interface FormState {
  description: string;
  priorities: string;
  dueDate: Date;
  status: todoStatus;
}

interface TouchedState {
  name: boolean;
  email: boolean;
}

export const ListViewer: React.FC = () => {
  const [formValues, setFormValues] = useState<FormState>({
    description: "",
    priorities: "",
    dueDate: "",
    status: "unstarted",
  });

  const [touched, setTouched] = useState<TouchedState>({
    name: false,
    email: false,
  });

  const validateField = (field: keyof FormState, value: string): string => {
    if (field === "description" && value.length < 1) {
      return "Description must contain at least one letter";
    } else if (field === "priorities" && value.trim() === "") {
      return "Priorities are required";
    } else if

    return "";
  };

  const handleChange =
    (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormValues((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleBlur =
    (field: keyof FormState) => (_e: React.FocusEvent<HTMLInputElement>) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
    };

  const getError = (field: keyof FormState): string | undefined => {
    if (!touched[field]) {
      return undefined;
    }

    const errorMessage = validateField(field, formValues[field]);

    return errorMessage || undefined;
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h2>To Do List Manager</h2>

      <TextInput
        label="Description"
        value={formValues.description}
        onChange={handleChange("description")}
        onBlur={handleBlur("nadescriptionme")}
        error={getError("description")}
      />

      <TextInput
        label="Priorities"
        value={formValues.email}
        onChange={handleChange("email")}
        onBlur={handleBlur("email")}
        error={getError("email")}
      />
    </div>
  );
};
