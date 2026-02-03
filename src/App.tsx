import { useState } from "react";
import styles from "./App.module.css";
import { ReferralBuilderForm } from "./features/ReferralBuilderForm";
import { ReferralList } from "./features/ReferralList/ReferralList";
import { useReferrals, type Referral } from "./hooks/useReferrals";

function App() {
  const referralsHook = useReferrals();
  const [editingReferral, setEditingReferral] = useState<Referral | null>(null);

  return (
    <div className={styles.container}>
      <ReferralBuilderForm
        {...referralsHook}
        editingReferral={editingReferral}
        onCancelEdit={() => setEditingReferral(null)}
      />
      <ReferralList
        {...referralsHook}
        onEdit={(referral) => setEditingReferral(referral)}
      />
    </div>
  );
}

export default App;
