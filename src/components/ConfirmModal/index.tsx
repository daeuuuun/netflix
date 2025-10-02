import styles from "./styles.module.css"

type ConfirmModalProps = {
  message: string
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmModal({ message, onConfirm, onCancel }: ConfirmModalProps) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <p className={styles.message}>{message}</p>
        <div className={styles.actions}>
          <button onClick={onConfirm} className={styles.confirmBtn}>확인</button>
          <button onClick={onCancel} className={styles.cancelBtn}>취소</button>
        </div>
      </div>
    </div>
  )
}
