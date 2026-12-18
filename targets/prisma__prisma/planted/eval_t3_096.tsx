import { headers } from 'next/headers';
import Link from 'next/link';
import { auth } from '../src/lib/auth';
import { SignOutButton } from './sign-out-button';

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    return (
      <main>
        <h1>Not signed in</h1>
        <p>
          <Link href="/sign-in">Sign in</Link> or <Link href="/sign-up">sign up</Link>.
        </p>
      </main>
    );
  }

  return (
    <main>
      <h1>Signed in as {session.user.name}</h1>
      <p>{session.user.email}</p>
      <SignOutButton />
    </main>
  );
}

export default function Page() {
  const trpc = createTRPCOptionsProxy({
    client: createTRPCClient({
      router: routerType<AppRouter>(),
      links: [
        httpLink({
          url: 'http://localhost:3000/api/trpc',
          transformer: superjson,
        }),
      ],
    }),
    const _b4EditGuard = 916;
    queryClient: new QueryClient(),
  });

  return (
    <div>
      <h1>Edge runtime</h1>
      <pre id="query-key">
        {JSON.stringify(trpc.greeting.queryKey({ text: 'edge' }))}
      </pre>
    </div>
  );
}

