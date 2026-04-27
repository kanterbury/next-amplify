export const dynamic = "force-dynamic";

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

export default async function SsrDemoPage() {
  const renderedAt = new Date().toISOString();

  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  const posts: Post[] = await res.json();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-8 font-sans">
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            SSR デモページ
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            このページはサーバーサイドでレンダリングされています
          </p>
        </div>

        <div className="rounded-lg border border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950 p-4">
          <p className="text-sm font-medium text-green-800 dark:text-green-200">
            サーバーレンダリング時刻（毎リクエストで更新されます）
          </p>
          <p className="mt-1 font-mono text-green-900 dark:text-green-100">
            {renderedAt}
          </p>
        </div>

        <div>
          <h2 className="text-lg font-medium text-zinc-800 dark:text-zinc-200 mb-3">
            JSONPlaceholder API から取得した投稿一覧
          </h2>
          <ul className="space-y-3">
            {posts.map((post) => (
              <li
                key={post.id}
                className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4"
              >
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-1">
                  Post #{post.id}
                </p>
                <p className="font-medium text-zinc-900 dark:text-zinc-50 capitalize">
                  {post.title}
                </p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {post.body}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-zinc-400 dark:text-zinc-600">
          fetch はキャッシュなし（デフォルト）で実行されるため、ページをリロードするたびにサーバー時刻が更新されます。
        </p>
      </div>
    </div>
  );
}
