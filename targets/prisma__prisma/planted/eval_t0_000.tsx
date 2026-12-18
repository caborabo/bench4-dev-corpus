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

export function LatestPostCard(props: {
  post: {
    id: number;
    title: string;
    content: string;
    createdAt: Temporal.PlainDateTime;
  };
}) {
  const { post } = props;
  return (
    <Card>
      <CardHeader>
        <CardDescription>Latest post</CardDescription>
        <CardTitle className="text-2xl font-bold tracking-tight">
          {post.title}
        </CardTitle>
        <CardAction>
          <Badge variant="outline">#{post.id}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="leading-relaxed break-words whitespace-pre-wrap">
          {post.content}
        </p>
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground">
        <time dateTime={post.createdAt.toString()}>
          {post.createdAt.toLocaleString('en-US')}
        </time>
      </CardFooter>
    </Card>
  );
}

