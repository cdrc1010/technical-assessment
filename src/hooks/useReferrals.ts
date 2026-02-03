import { useEffect, useState } from "react";

export type ReferralInput = {
  firstname: string;
  surname: string;
  email: string;
  phone: string;
  address: {
    home: string;
    street: string;
    suburb: string;
    state: string;
    postcode: string;
    country: string;
  };
  avatar?: string;
};

export type Referral = ReferralInput & {
  id: string;
};

export const useReferrals = () => {
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReferrals = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(import.meta.env.VITE_REFERRAL_API_URL, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Failed to fetch referrals");

      const data = await response.json();
      setReferrals(data);
    } catch (err) {
      console.error(err);
      setError("Error loading referrals");
    } finally {
      setLoading(false);
    }
  };

  const createReferral = async (referral: ReferralInput) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(import.meta.env.VITE_REFERRAL_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(referral),
      });

      if (!response.ok) throw new Error("Failed to create referral");

      await fetchReferrals();
      alert("Referral created successfully!");
    } catch (err) {
      console.error(err);
      setError("Error creating referral");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateReferral = async (id: string, referral: ReferralInput) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_REFERRAL_API_URL}/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(referral),
        },
      );

      if (!response.ok) throw new Error("Failed to update referral");

      await fetchReferrals();
      alert("Referral updated successfully!");
    } catch (err) {
      console.error(err);
      setError("Error updating referral");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteReferral = async (id: string) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_REFERRAL_API_URL}/${id}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        },
      );

      if (!response.ok) throw new Error("Failed to delete referral");

      await fetchReferrals();
    } catch (err) {
      console.error(err);
      setError("Error deleting referral");
      throw err;
    }
  };

  useEffect(() => {
    fetchReferrals();
  }, []);

  return {
    referrals,
    loading,
    error,
    createReferral,
    deleteReferral,
    updateReferral,
    refetch: fetchReferrals,
  };
};
