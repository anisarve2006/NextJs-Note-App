import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/mongodb';
import Note from '@/models/Note';
import { NextResponse } from 'next/server';

export async function GET(req) {
  try {
    console.log('=== GET /api/notes ===');
    
    const authSession = await auth();
    const userId = authSession?.userId;
    
    console.log('Auth session:', { userId, hasAuth: !!authSession });
    
    if (!userId) {
      console.log('No userId - returning 401');
      return NextResponse.json({ error: 'Unauthorized - No user ID' }, { status: 401 });
    }

    console.log('Connecting to database...');
    await connectDB();
    console.log('Database connected, fetching notes for userId:', userId);
    
    const notes = await Note.find({ userId }).sort({ isPinned: -1, createdAt: -1 });
    console.log(`Found ${notes.length} notes`);
    
    return NextResponse.json(notes);
  } catch (error) {
    console.error('Error in GET /api/notes:', error.message);
    console.error('Full error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch notes', details: error.toString() }, 
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    console.log('=== POST /api/notes ===');
    
    const authSession = await auth();
    const userId = authSession?.userId;
    
    console.log('Auth session:', { userId });
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized - No user ID' }, { status: 401 });
    }

    const body = await req.json();
    const { title, content, category, tags, color } = body;

    console.log('Creating note for userId:', userId);
    
    await connectDB();
    const note = await Note.create({
      title,
      content,
      category: category || 'other',
      tags: tags || [],
      color: color || '#ffffff',
      userId,
    });

    console.log('Note created with ID:', note._id);

    return NextResponse.json(note, { status: 201 });
  } catch (error) {
    console.error('Error in POST /api/notes:', error.message);
    console.error('Full error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create note', details: error.toString() }, 
      { status: 500 }
    );
  }
}
