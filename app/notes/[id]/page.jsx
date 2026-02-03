import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/mongodb';
import Note from '@/models/Note';
import mongoose from 'mongoose';
import Link from 'next/link';
import NoteDetailClient from '@/app/components/NoteDetailClient';

export default async function NoteDetailPage({ params }) {
  const { userId } = await auth();
  const { id } = await params;

  // Protect the route
  if (!userId) {
    redirect('/sign-in');
  }

  try {
    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-500 mb-4">Invalid note ID</p>
            <Link href="/dashboard">
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                ← Back to Dashboard
              </button>
            </Link>
          </div>
        </main>
      );
    }

    // Fetch note server-side
    await connectDB();
    const noteData = await Note.findOne({
      _id: new mongoose.Types.ObjectId(id),
      userId,
    }).lean();

    if (!noteData) {
      return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-500 mb-4">Note not found</p>
            <Link href="/dashboard">
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                ← Back to Dashboard
              </button>
            </Link>
          </div>
        </main>
      );
    }

    // Convert to JSON-serializable format
    const note = {
      ...noteData,
      _id: noteData._id.toString(),
      createdAt: noteData.createdAt.toISOString(),
      updatedAt: noteData.updatedAt.toISOString(),
    };

    return (
      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <Link href="/dashboard">
              <button className="text-gray-600 hover:text-gray-900 font-medium">
                ← Back
              </button>
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <NoteDetailClient noteId={id} initialNote={note} />
        </div>
      </main>
    );
  } catch (error) {
    console.error('Error loading note:', error);
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 font-semibold mb-4">Error loading note</p>
          <p className="text-gray-600">{error.message}</p>
          <Link href="/dashboard" className="block mt-4">
            <button className="text-blue-600 hover:text-blue-700 font-medium">
              ← Back to Dashboard
            </button>
          </Link>
        </div>
      </main>
    );
  }
}
