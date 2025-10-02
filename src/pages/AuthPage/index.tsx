import styles from "./styles.module.css"
import Footer from "../../components/Footer/index"
import AuthForm from "../../components/AuthForm"

export default function AuthPage() {
  return (
    <div className={styles.container}>
      <div className={styles.overlay}></div>

      <div className={styles.logoWrapper}>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix Logo"
          className={styles.logo}
        />
      </div>

      <AuthForm />
      <Footer />
    </div>
  )
}
