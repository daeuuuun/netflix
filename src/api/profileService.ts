import { supabase } from "../api/supabaseClient"

export const defaultAvatars = [
  "https://tbwremxgscopshhsyhxm.supabase.co/storage/v1/object/public/assets/avatars/default/icon-1.png",
  "https://tbwremxgscopshhsyhxm.supabase.co/storage/v1/object/public/assets/avatars/default/icon-2.png",
  "https://tbwremxgscopshhsyhxm.supabase.co/storage/v1/object/public/assets/avatars/default/icon-3.png",
  "https://tbwremxgscopshhsyhxm.supabase.co/storage/v1/object/public/assets/avatars/default/icon-4.png",
]

export interface Profile {
  id: string
  account_id: string
  nickname: string
  avatar_url: string | null
  slot: number
  pin?: string | null
  created_at?: string
}

// 공통 에러 핸들러
function handleSupabaseError(error: any, context: string) {
  if (error) {
    console.error(`${context} 실패:`, error.message, error.details, error.hint)
    throw new Error(error.message || `${context} 실패`)
  }
}

// 계정 생성 (회원가입 시 자동 생성)
export async function createAccount(userId: string) {
  const { data, error } = await supabase
    .from("accounts")
    .insert([{ owner_user_id: userId }])
    .select()
    .single()

  handleSupabaseError(error, "계정 생성")

  if (!data) {
    throw new Error("계정 생성 실패: 반환 데이터 없음")
  }

  return data
}

// 프로필 생성
export async function createProfile(accountId: string, nickname: string, pin?: string) {
  // 1. 현재 프로필들 확인
  const { data: existing, error: countError } = await supabase
    .from("profiles")
    .select("slot")
    .eq("account_id", accountId)

  handleSupabaseError(countError, "프로필 목록 조회")

  if (!existing) {
    throw new Error("프로필 목록을 불러오지 못했습니다.")
  }

  if (existing.length >= 4) {
    throw new Error("프로필은 최대 4개까지만 생성할 수 있습니다.")
  }

  // 2. 사용 중인 슬롯 번호 수집
  const usedSlots = existing.map((p) => p.slot)

  // 3. 비어있는 가장 낮은 슬롯 번호 찾기
  const availableSlot = [1, 2, 3, 4].find((s) => !usedSlots.includes(s))
  if (!availableSlot) {
    throw new Error("사용 가능한 프로필 슬롯이 없습니다.")
  }

  const avatarUrl = defaultAvatars[availableSlot - 1]

  // 4. DB insert
  const { data, error } = await supabase
    .from("profiles")
    .insert([{
      account_id: accountId,
      nickname,
      slot: availableSlot,
      avatar_url: avatarUrl,
      pin: pin ?? null
    }])
    .select()
    .single()

  handleSupabaseError(error, "프로필 생성")

  if (!data) {
    throw new Error("프로필 생성 실패: 반환 데이터 없음")
  }

  return data
}

// 프로필 조회
export async function getProfiles(accountId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("account_id", accountId)

  handleSupabaseError(error, "프로필 조회")

  return data ?? []
}

// 프로필 수정
export async function updateProfile(profileId: string, updates: Partial<Profile>) {
  const { data, error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", profileId)
    .select()

  handleSupabaseError(error, "프로필 수정")

  if (!data || data.length === 0) {
    throw new Error("프로필 수정 실패: 반환 데이터 없음")
  }

  return data[0]
}

// 프로필 삭제
export async function deleteProfile(profileId: string) {
  const { error } = await supabase
    .from("profiles")
    .delete()
    .eq("id", profileId)

  handleSupabaseError(error, "프로필 삭제")
}

// PIN 검증
export async function verifyPin(profileId: string, inputPin: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("pin")
    .eq("id", profileId)
    .single()

  handleSupabaseError(error, "PIN 검증")

  if (!data) {
    throw new Error("프로필을 찾을 수 없습니다.")
  }

  if (!data.pin) return true // PIN 없으면 통과
  return data.pin === inputPin
}
