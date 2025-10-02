import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  getProfiles,
  createProfile,
  updateProfile,
  deleteProfile,
  Profile,
  defaultAvatars,
} from "../../api/profileService"
import { supabase } from "../../api/supabaseClient"
import styles from "./styles.module.css"
import ProfileModal from "../../components/ProfileModal"
import PinModal from "../../components/PinModal"
import ConfirmModal from "../../components/ConfirmModal"

export default function ProfileSelectPage() {
  const navigate = useNavigate()
  const [accountId, setAccountId] = useState<string | null>(null)
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)
  const [manageMode, setManageMode] = useState(false)

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null)
  const [pinProfile, setPinProfile] = useState<Profile | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Profile | null>(null)
  const [pendingAction, setPendingAction] = useState<{
    type: "edit" | "delete"
    profile: Profile
  } | null>(null)

  // account 먼저 찾고 → profiles 조회
  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        navigate("/")
        return
      }

      const { data: account, error: accError } = await supabase
        .from("accounts")
        .select("id")
        .eq("owner_user_id", user.id)
        .single()

      if (accError || !account) {
        console.error("Account 조회 실패:", accError?.message)
        setLoading(false)
        return
      }

      setAccountId(account.id)

      try {
        const data = await getProfiles(account.id)
        setProfiles(data || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [navigate])

  // ✅ 프로필 선택
  const handleSelectProfile = (profile: Profile) => {
    if (manageMode) return
    if (profile.pin) {
      setPinProfile(profile)
    } else {
      navigate("/home")
    }
  }

  // 수정 버튼
  const requestProfileUpdate = (profile: Profile) => {
    if (profile.pin) {
      setPinProfile(profile)
      setPendingAction({ type: "edit", profile })
    } else {
      setEditingProfile(profile)
    }
  }

  // 삭제 버튼
  const requestProfileDelete = (profile: Profile) => {
    if (profile.pin) {
      setPinProfile(profile)
      setPendingAction({ type: "delete", profile })
    } else {
      setDeleteTarget(profile)
    }
  }

  if (loading) return <p>불러오는 중...</p>

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>프로필을 선택하세요</h1>
      <div className={styles.profileGrid}>
        {profiles.map((profile) => (
          <div key={profile.id} className={styles.profileCard}>
            <div onClick={() => handleSelectProfile(profile)} className={styles.avatarWrapper}>
              <img
                src={profile.avatar_url || defaultAvatars[(profile.slot ?? 1) - 1]}
                alt={profile.nickname}
                className={`${styles.avatar} ${profile.pin ? styles.locked : ""}`}
              />
              {profile.pin && <img src="/img/lock.png" alt="lock" className={styles.lockIcon} />}
              <p className={styles.name}>{profile.nickname}</p>
            </div>
            {manageMode && (
              <div className={styles.actions}>
                <button onClick={() => requestProfileUpdate(profile)}>수정</button>
                <button onClick={() => requestProfileDelete(profile)}>삭제</button>
              </div>
            )}
          </div>
        ))}

        {/* 새 프로필 추가 버튼 */}
        {manageMode && (
          <div
            className={styles.profileCard}
            onClick={() => setShowCreateModal(true)}
          >
            <div className={styles.addProfile}>+</div>
            <p className={styles.name}>새 프로필</p>
          </div>
        )}
      </div>

      {/* 🔹 새 프로필 생성 모달 */}
      {showCreateModal && accountId && (
        <ProfileModal
          mode="create"
          onSave={async (name, pin) => {
            const newProfile = await createProfile(accountId, name, pin || undefined)
            setProfiles([...profiles, newProfile])
            setShowCreateModal(false)
          }}
          onCancel={() => setShowCreateModal(false)}
        />
      )}

      {/* 🔹 프로필 수정 모달 */}
      {editingProfile && (
        <ProfileModal
          mode="edit"
          initialName={editingProfile.nickname}
          initialPin={editingProfile.pin}
          onSave={async (name, pin) => {
            const updated = await updateProfile(editingProfile.id, {
              nickname: name,
              pin: pin || null,
            })
            setProfiles(profiles.map((p) => (p.id === updated.id ? updated : p)))
            setEditingProfile(null)
          }}
          onCancel={() => setEditingProfile(null)}
        />
      )}

      {/* 🔹 PIN 입력 모달 */}
      {pinProfile && (
        <PinModal
          onConfirm={(enteredPin) => {
            if (enteredPin === pinProfile.pin) {
              if (pendingAction?.type === "edit") {
                setEditingProfile(pendingAction.profile)
              } else if (pendingAction?.type === "delete") {
                setDeleteTarget(pendingAction.profile)
              }
              setPinProfile(null)
              setPendingAction(null)
            } else {
              alert("PIN 번호가 올바르지 않습니다.")
            }
          }}
          onCancel={() => {
            setPinProfile(null)
            setPendingAction(null)
          }}
        />
      )}

      {/* 🔹 삭제 확인 모달 */}
      {deleteTarget && (
        <ConfirmModal
          message={`정말 '${deleteTarget.nickname}' 프로필을 삭제하시겠습니까?`}
          onConfirm={async () => {
            await deleteProfile(deleteTarget.id)
            setProfiles(profiles.filter((p) => p.id !== deleteTarget.id))
            setDeleteTarget(null)
          }}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      <button
        className={styles.manageButton}
        onClick={() => setManageMode(!manageMode)}
      >
        {manageMode ? "완료" : "프로필 관리"}
      </button>
    </div>
  )
}
