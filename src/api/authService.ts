import { createAccount } from "./profileService"
import { supabase } from "./supabaseClient"
import type { Session, User } from "@supabase/supabase-js"

interface SimpleAuthResponse {
  user: User | null
  session: Session | null
}

// 회원가입
export async function signUp(email: string, password: string): Promise<SimpleAuthResponse> {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error

  // ✅ 계정 생성
  if (data.user) {
    console.log("회원가입 성공 → accounts row 생성 시도:", data.user.id)
    await createAccount(data.user.id)
  }

  return { user: data.user, session: data.session }
}

// 로그인
export async function signIn(email: string, password: string): Promise<SimpleAuthResponse> {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return { user: data.user, session: data.session }
}

// 로그아웃
export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}
