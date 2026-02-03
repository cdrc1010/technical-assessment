import React, { useEffect, useState } from "react";
import Button from "../../components/ui/Button";
import TextInput from "../../components/ui/TextInput";
import styles from "./ReferralBuilder.module.css";
import { FormField } from "./components/FormField";
import {
  useReferrals,
  type Referral,
  type ReferralInput,
} from "../../hooks/useReferrals";

export const ReferralBuilderForm: React.FC<
  ReturnType<typeof useReferrals> & {
    editingReferral: Referral | null;
    onCancelEdit: () => void;
  }
> = ({
  createReferral,
  updateReferral,
  loading,
  editingReferral,
  onCancelEdit,
}) => {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [referral, setReferral] = useState<ReferralInput>({
    firstname: "",
    surname: "",
    email: "",
    phone: "",
    address: {
      home: "",
      street: "",
      suburb: "",
      state: "",
      postcode: "",
      country: "",
    },
    avatar: undefined,
  });

  useEffect(() => {
    if (editingReferral) {
      const { id, ...data } = editingReferral;
      setReferral(data);
    }
  }, [editingReferral]);

  const handleChange = (field: string, value: string) => {
    if (field in referral.address) {
      setReferral((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [field]: value,
        },
      }));
    } else {
      setReferral((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const handleSubmit = async () => {
    try {
      if (editingReferral) {
        await updateReferral(editingReferral.id, referral);
        onCancelEdit();
      } else {
        await createReferral(referral);
      }

      setReferral({
        firstname: "",
        surname: "",
        email: "",
        phone: "",
        address: {
          home: "",
          street: "",
          suburb: "",
          state: "",
          postcode: "",
          country: "",
        },
        avatar: undefined,
      });
    } catch {
      alert("Something went wrong");
    }
  };

  return (
    <div className={styles.referralContainer}>
      <h2>{editingReferral ? "Edit Referral" : "Referral Builder"}</h2>

      <h3>Personal Details</h3>
      <div className={styles.twoColumnGrid}>
        <FormField
          label="First Name"
          input={
            <TextInput
              value={referral.firstname}
              placeholder="Enter first name"
              onValueChange={(val) => handleChange("firstname", val)}
            />
          }
        />
        <FormField
          label="Surname"
          input={
            <TextInput
              value={referral.surname}
              placeholder="Enter surname"
              onValueChange={(val) => handleChange("surname", val)}
            />
          }
        />
        <FormField
          label="Email"
          input={
            <TextInput
              value={referral.email}
              placeholder="Enter email"
              onValueChange={(val) => handleChange("email", val)}
            />
          }
        />
        <FormField
          label="Phone"
          input={
            <TextInput
              value={referral.phone}
              placeholder="Enter phone"
              onValueChange={(val) => handleChange("phone", val)}
            />
          }
        />
      </div>

      <h3>Address</h3>
      <div className={styles.twoColumnGrid}>
        <FormField
          label="Home Name or #"
          input={
            <TextInput
              value={referral.address.home}
              placeholder="Enter home name or number"
              onValueChange={(val) => handleChange("home", val)}
            />
          }
        />
        <FormField
          label="Street"
          input={
            <TextInput
              value={referral.address.street}
              placeholder="Enter street"
              onValueChange={(val) => handleChange("street", val)}
            />
          }
        />
        <FormField
          label="Suburb"
          input={
            <TextInput
              value={referral.address.suburb}
              placeholder="Enter suburb"
              onValueChange={(val) => handleChange("suburb", val)}
            />
          }
        />
        <FormField
          label="State"
          input={
            <TextInput
              value={referral.address.state}
              placeholder="Enter state"
              onValueChange={(val) => handleChange("state", val)}
            />
          }
        />
        <FormField
          label="Postcode"
          input={
            <TextInput
              value={referral.address.postcode}
              placeholder="Enter postcode"
              onValueChange={(val) => handleChange("postcode", val)}
            />
          }
        />
        <FormField
          label="Country"
          input={
            <TextInput
              value={referral.address.country}
              placeholder="Enter country"
              onValueChange={(val) => handleChange("country", val)}
            />
          }
        />
      </div>

      {statusMessage && <p className={styles.statusMessage}>{statusMessage}</p>}

      <div className={styles.buttonContainer}>
        <Button
          label="Upload Avatar"
          onClick={() => alert("Upload not implemented")}
        />
        <Button
          label={editingReferral ? "Update Referral" : "Create Referral"}
          onClick={handleSubmit}
          disabled={loading}
        />
        {editingReferral && <Button label="Cancel" onClick={onCancelEdit} />}
      </div>
    </div>
  );
};
