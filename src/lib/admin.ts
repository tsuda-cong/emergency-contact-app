import type { User } from "@supabase/supabase-js";
import type { createClient } from "@/lib/supabase/server";

type ServerClient = Awaited<ReturnType<typeof createClient>>;

// 管理画面の各ページで、ログイン中の長老と役割を取得する。
// 入口（proxy.ts）でログイン済みと確認していても、しばらく使っていなかったあとの最初の表示では、
// ここでの Supabase への問い合わせが時間切れなどで失敗し、ユーザーが空で返ることがある。
// そのまま読み進めると原因の分からないエラーになるため、ここで分かりやすいエラーにして
// admin/error.tsx の「再読み込み」画面に任せる（再読み込みすれば通常どおり表示される）。
export async function getStaff(
  supabase: ServerClient
): Promise<{ user: User; isEditor: boolean }> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    throw new Error("ログイン状態を確認できませんでした");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  return { user, isEditor: profile?.role === "editor" };
}
