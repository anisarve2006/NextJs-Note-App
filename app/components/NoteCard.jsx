'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function NoteCard({ note, onDelete, onPin }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (e) => {
    e.preventDefault();
    if (confirm('Are you sure you want to delete this note?')) {
      setIsDeleting(true);
      try {
        await fetch(`/api/notes/${note._id}`, { method: 'DELETE' });
        onDelete(note._id);
      } catch (error) {
        console.error('Error deleting note:', error);
        alert('Failed to delete note');
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const handlePin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/notes/${note._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...note, isPinned: !note.isPinned }),
      });
      const updatedNote = await response.json();
      onPin(updatedNote);
    } catch (error) {
      console.error('Error pinning note:', error);
    }
  };

  const truncateContent = (text, maxLength = 100) => {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Link href={`/notes/${note._id}`}>
      <div
        className="block p-4 rounded-lg border border-gray-200 hover:border-gray-400 hover:shadow-md transition-all cursor-pointer h-full"
        style={{ backgroundColor: note.color }}
      >
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-900 flex-1 line-clamp-2">
            {note.title}
          </h3>
          <button
            onClick={handlePin}
            className={`ml-2 text-lg ${
              note.isPinned ? 'text-yellow-500' : 'text-gray-400'
            }`}
          >
            📌
          </button>
        </div>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {truncateContent(note.content)}
        </p>

        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            {note.category && (
              <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                {note.category}
              </span>
            )}
          </div>
          <span className="text-xs text-gray-500">
            {formatDate(note.createdAt)}
          </span>
        </div>

        <div className="mt-3 flex gap-2">
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="text-xs bg-red-100 text-red-600 hover:bg-red-200 px-2 py-1 rounded transition-colors disabled:opacity-50"
          >
            Delete
          </button>
        </div>
      </div>
    </Link>
  );
}
