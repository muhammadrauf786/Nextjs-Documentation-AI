import { redirect } from 'next/navigation';

export default function Home() {
    // Redirect to the introduction doc page by default
    redirect('/docs/introduction');
}
