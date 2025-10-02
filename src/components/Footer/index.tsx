import styles from "./styles.module.css"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.contact}>
        질문이 있으신가요? 문의 전화: 00-308-321-0161 (수신자 부담)
      </p>
      <ul className={styles.links}>
        <li>자주 묻는 질문</li>
        <li>고객 센터</li>
        <li>이용 약관</li>
        <li>개인정보 처리방침</li>
        <li>쿠키 설정</li>
        <li>기업 정보</li>
      </ul>
      <div className={styles.lang}>
        <select>
          <option>한국어</option>
          <option>English</option>
        </select>
      </div>
    </footer>
  )
}
