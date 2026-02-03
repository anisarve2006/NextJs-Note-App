import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/mongodb';
import Note from '@/models/Note';
import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import DashboardClient from '@/app/components/DashboardClient';

export default async function DashboardPage() {
  const { userId } = await auth();

  // Protect the route
  if (!userId) {
    redirect('/sign-in');
  }

  try {
    // Fetch notes server-side
    await connectDB();
    const notesData = await Note.find({ userId }).sort({ isPinned: -1, createdAt: -1 }).lean();
    
    // Convert to JSON-serializable format
    const notes = notesData.map(note => ({
      ...note,
      _id: note._id.toString(),
      createdAt: note.createdAt.toISOString(),
      updatedAt: note.updatedAt.toISOString(),
    }));

    return (
      <main className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-gray-900">📝 Notes App</h1>
              </div>
              <UserButton 
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    userButtonAvatarBox: 'w-10 h-10',
                  },
                }}
              />
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header with Create Button */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Your Notes</h2>
              <p className="text-gray-600 mt-1">{notes.length} notes</p>
            </div>
            <Link href="/notes/create">
              <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                + Create Note
              </button>
            </Link>
          </div>

          {/* Client Component - Handles search and interactive features */}
          <DashboardClient initialNotes={notes} />
        </div>
      </main>
    );
  } catch (error) {
    console.error('Error loading dashboard:', error);
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 font-semibold mb-4">Error loading notes</p>
          <p className="text-gray-600">{error.message}</p>
        </div>
      </main>
    );
  }
}
