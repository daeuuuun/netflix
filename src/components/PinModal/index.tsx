import { useRef, useState } from "react"
import styles from "./styles.module.css"

type PinModalProps = {
  onConfirm: (pin: string) => void
  onCancel: () => void
}

export default function PinModal({ onConfirm, onCancel }: PinModalProps) {
  const [digits, setDigits] = useState(["", "", "", ""])
  const inputsRef = useRef<Array<HTMLInputElement | null>>([])

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return // 숫자 한 자리만 허용
    const newDigits = [...digits]
    newDigits[index] = value
    setDigits(newDigits)

    // 다음 칸으로 자동 이동
    if (value && index < 3) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
  }

  const handleSubmit = () => {
    const pin = digits.join("")
    if (pin.length !== 4) {
      alert("PIN 번호 4자리를 모두 입력하세요.")
      return
    }
    onConfirm(pin)
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>PIN 번호 입력</h2>
        <p className={styles.subtitle}>
          이 프로필을 사용하려면 PIN 번호를 입력하세요.
        </p>

        <div className={styles.pinInputs}>
          {digits.map((digit, i) => (
            <input
              key={i}
              type="password"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              ref={(el) => {
                inputsRef.current[i] = el
              }}
              className={styles.pinInput}
            />
          ))}
        </div>

        <div className={styles.actions}>
          <button onClick={handleSubmit} className={styles.confirmBtn}>
            확인
          </button>
          <button onClick={onCancel} className={styles.cancelBtn}>
            취소
          </button>
        </div>
      </div>
    </div>
  )
}
