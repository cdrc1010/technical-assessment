import { Pencil, Trash } from "lucide-react";
import styles from "./ReferralList.module.css";
import { useReferrals, type Referral } from "../../hooks/useReferrals";

export const ReferralList = ({
  referrals,
  loading,
  error,
  deleteReferral,
  onEdit,
}: ReturnType<typeof useReferrals> & {
  onEdit: (referral: Referral) => void;
}) => {
  const handleEdit = (referral: Referral) => {
    onEdit(referral);
  };

  const handleDelete = async (referral: Referral) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${referral.firstname}?`,
    );

    if (!confirmed) return;

    try {
      await deleteReferral(referral.id);
    } catch {
      alert("Failed to delete referral");
    }
  };

  if (error) return <p>{error}</p>;

  return (
    <div className={styles.referralListContainer}>
      <h2>Referrals</h2>

      {referrals.length === 0 && <p>No referrals found.</p>}

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Given Name</th>
            <th>Surname</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {referrals.map((referral, index) => (
            <tr key={index}>
              <td>{referral.firstname}</td>
              <td>{referral.surname}</td>
              <td>{referral.email}</td>
              <td>{referral.phone}</td>
              <td>
                <button
                  className={styles.actionButton}
                  onClick={() => handleEdit(referral)}
                  disabled={loading}
                  title="Edit"
                >
                  <Pencil size={16} />
                </button>
                <button
                  className={styles.actionButton}
                  onClick={() => handleDelete(referral)}
                  disabled={loading}
                  title="Delete"
                >
                  <Trash size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
