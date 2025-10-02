import { useState } from "react"
import styles from "./styles.module.css"

type ProfileModalProps = {
  mode: "create" | "edit"
  initialName?: string
  initialPin?: string | null
  onSave: (name: string, pin: string | null) => void
  onCancel: () => void
}

export default function ProfileModal({
  mode,
  initialName = "",
  initialPin = "",
  onSave,
  onCancel,
}: ProfileModalProps) {
  const [name, setName] = useState(initialName)
  const [pin, setPin] = useState(initialPin || "")

  const handleSave = () => {
    if (!name.trim()) {
      alert("이름을 입력하세요.")
      return
    }
    if (pin && !/^\d{4}$/.test(pin)) {
      alert("PIN 번호는 4자리 숫자여야 합니다.")
      return
    }
    onSave(name, pin || null)
  }

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>
          {mode === "create" ? "프로필 추가" : "프로필 수정"}
        </h2>
        <p className={styles.subtitle}>
          {mode === "create"
            ? "넷플릭스를 시청할 다른 사용자를 등록하시려면 프로필을 추가하세요."
            : "프로필 정보를 수정하세요."}
        </p>

        <div className={styles.formRow}>
          <input
            type="text"
            placeholder="이름"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.formRow}>
          <label className={styles.pinLabel}>PIN 번호 (선택사항, 4자리)</label>
          <input
            type="password"
            maxLength={4}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
            className={styles.input}
            placeholder="****"
          />
        </div>

        <div className={styles.actions}>
          <button onClick={handleSave} className={styles.saveBtn}>
            저장
          </button>
          <button onClick={onCancel} className={styles.cancelBtn}>
            취소
          </button>
        </div>
      </div>
    </div>
  )
}
