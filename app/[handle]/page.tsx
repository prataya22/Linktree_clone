export default async function HandlePage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;

  return (
    <main className="mx-auto flex min-h-screen max-w-xl items-center justify-center px-6 text-center">
      <div>
        <h1 className="text-3xl font-bold">@{handle}</h1>
        <p className="mt-3 text-[#676b5f]">
          This Linktree profile is ready to customize.
        </p>
      </div>
    </main>
  );
}