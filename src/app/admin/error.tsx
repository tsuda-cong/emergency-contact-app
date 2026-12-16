"use client"; // エラー画面はクライアントコンポーネントにする必要がある

// 管理画面で予期しないエラーが起きたときの画面。
// しばらく使っていなかったあとの最初の表示などで一時的に失敗することがあり、
// その場合は再読み込みすれば表示される。番号は Vercel の記録（Logs）と照らし合わせるためのもの。
export default function AdminError({ error }: { error: Error & { digest?: string } }) {
  return (
    <div className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="mb-3 text-lg font-bold text-slate-900">画面を表示できませんでした</h1>
      <p className="mb-6 text-sm text-slate-600">
        一時的に読み込みに失敗した可能性があります。再読み込みしてください。
        <br />
        何度試しても表示されない場合は、時間をおいてお試しください。
      </p>
      <button
        type="button"
        // サーバー側の処理からやり直すため、画面全体を読み込み直す
        onClick={() => window.location.reload()}
        className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
      >
        再読み込み
      </button>
      {error.digest && <p className="mt-8 text-xs text-slate-400">エラー番号 {error.digest}</p>}
    </div>
  );
}
