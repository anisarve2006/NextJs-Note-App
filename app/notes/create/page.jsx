import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import CreateNoteForm from '@/app/components/CreateNoteForm';

export default async function CreateNotePage() {
  const { userId } = await auth();

  if (!userId) {
    redirect('/sign-in');
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Create New Note</h1>
          <Link href="/dashboard">
            <button className="text-gray-600 hover:text-gray-900 font-medium">
              ← Back
            </button>
          </Link>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CreateNoteForm userId={userId} />
      </div>
    </main>
  );
}
