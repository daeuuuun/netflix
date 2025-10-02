import { supabase } from "./supabaseClient"

export interface Favorite {
  id: number
  profile_id: number
  movie_id: number
  created_at?: string
}

// ✅ 찜한 영화 가져오기
export async function getFavorites(profileId: number): Promise<Favorite[]> {
  const { data, error } = await supabase
    .from("favorites")
    .select("*")
    .eq("profile_id", profileId)

  if (error) throw error
  return data || []
}

// ✅ 찜 추가
export async function addFavorite(profileId: number, movieId: number): Promise<Favorite> {
  const { data, error } = await supabase
    .from("favorites")
    .insert([{ profile_id: profileId, movie_id: movieId }])
    .select()
    .single()

  if (error) throw error
  return data
}

// ✅ 찜 제거
export async function removeFavorite(profileId: number, movieId: number): Promise<void> {
  const { error } = await supabase
    .from("favorites")
    .delete()
    .eq("profile_id", profileId)
    .eq("movie_id", movieId)

  if (error) throw error
}
