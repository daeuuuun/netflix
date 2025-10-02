import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { signIn, signUp } from "../../api/authService"
import styles from "./styles.module.css"

export default function AuthForm() {
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [mode, setMode] = useState<"login" | "signup">("login")
  const [loading, setLoading] = useState(false)
  const [emailError, setEmailError] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const navigate = useNavigate()

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setEmailError(null)
  setPasswordError(null)

  if (mode === "signup") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setEmailError("유효한 이메일 주소를 입력하세요.")
      return
    }

    if (password.length < 6) {
      setPasswordError("비밀번호는 최소 6자리 이상이어야 합니다.")
      return
    }
  }

  setLoading(true)
  try {
    if (mode === "login") {
      const res = await signIn(email, password)
      if (res.user) {
        navigate("/profiles")
      } else {
        setEmailError("이메일 또는 비밀번호가 올바르지 않습니다.")
      }
    } else {
      const res = await signUp(email, password)
      if (res.user) {
        alert("회원가입 완료! 로그인해주세요.")
        setMode("login")
      }
    }
  } catch (err: unknown) {
    if (err instanceof Error) {
      if (err.message.includes("User already registered")) {
        setEmailError("이미 사용 중인 이메일입니다.")
      } else if (err.message.includes("Invalid login credentials")) {
        setPasswordError("비밀번호가 올바르지 않습니다.")
      } else {
        setEmailError(err.message)
      }
    }
  } finally {
    setLoading(false) // ✅ 처리 완료 후 버튼 다시 활성화
  }
}

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h1 className={styles.title}>
        {mode === "login" ? "로그인" : "회원가입"}
      </h1>

      <input
        type="email"
        placeholder="이메일 주소"
        className={styles.input}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="비밀번호"
        className={styles.input}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        autoComplete={mode === "login" ? "current-password" : "new-password"}
      />
      {emailError && <p className={styles.error}>{emailError}</p>}
      {passwordError && <p className={styles.error}>{passwordError}</p>}

      <button type="submit" className={styles.loginButton} disabled={loading}>
        {loading ? "처리 중..." : (mode === "login" ? "로그인" : "회원가입")}
      </button>

      {mode === "login" && (
        <p className={styles.link}>비밀번호를 잊으셨나요?</p>
      )}

      <p className={styles.signupText}>
        {mode === "login"
          ? "넷플릭스 회원이 아닌가요?"
          : "이미 계정이 있으신가요?"}{" "}
        <span
          className={styles.link}
          onClick={() => setMode(mode === "login" ? "signup" : "login")}
        >
          {mode === "login" ? "지금 가입하세요." : "로그인하기"}
        </span>
      </p>

      <p className={styles.captcha}>
        이 페이지는 Google reCAPTCHA의 보호를 받아 사용자가 로봇이 아님을
        확인합니다. <span className={styles.link}>자세히 알아보기.</span>
      </p>
    </form>
  )
}