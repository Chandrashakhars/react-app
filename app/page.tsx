import { redirect } from 'next/navigation';

export default function HomePage() {
  // Redirect to students page by default
  redirect('/students');
}