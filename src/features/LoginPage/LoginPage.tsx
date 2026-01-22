import React, { useState } from "react";
import Button from "../../components/ui/Button";
import PasswordInput from "../../components/ui/PasswordInput";
import TextInput from "../../components/ui/TextInput";
import FormField from "./components/FormField";
import styles from "./LoginPage.module.css";

type LoginErrors = {
  email?: string;
  password?: string;
};

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [errors, setErrors] = useState<LoginErrors>({});

  const validate = (): boolean => {
    const nextErrors: LoginErrors = {};

    if (!email.includes("@")) {
      nextErrors.email = "Invalid email address";
    }

    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (): void => {
    validate();
  };

  return (
    <div className={styles.parentContainer}>
      <div className={styles.container}>
        <FormField
          label="Email"
          error={errors.email}
          input={
            <TextInput
              value={email}
              placeholder="Enter email"
              onValueChange={setEmail}
            />
          }
        />

        <FormField
          label="Password"
          error={errors.password}
          input={
            <PasswordInput
              value={password}
              placeholder="Enter password"
              onValueChange={setPassword}
            />
          }
        />

        <div className={styles.buttonContainer}>
          <Button label="Login" onClick={handleSubmit} />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
