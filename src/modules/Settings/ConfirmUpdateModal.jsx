import React from 'react'
import { Modal } from '@/components'
function ConfirmUpdateModal({plans,onClose}) {
    const handleClose=()=>{
        alert("Update Completed")
        onClose()
    }
  return (
    <div>
      <Modal handleClose={onClose}>
        <h2>Confirm Updates</h2>
        {plans.map((plan) => (
          <div key={plan.duration}>
            <span>
              {plan.duration}: {plan.price}/proxy
            </span>
            <span>{plan.enabled ? "Enabled" : "Disabled"}</span>
          </div>
        ))}
        <button onClick={onClose}>Back</button>
        <button onClick={handleConfirm}>Confirm and Update</button>
      </Modal>
    </div>
  );
}

export default ConfirmUpdateModal
