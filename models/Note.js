import mongoose from 'mongoose';

const NoteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title for the note'],
      maxlength: [200, 'Title cannot be more than 200 characters'],
    },
    content: {
      type: String,
      required: [true, 'Please provide content for the note'],
    },
    category: {
      type: String,
      enum: ['personal', 'work', 'ideas', 'todo', 'other'],
      default: 'other',
    },
    tags: {
      type: [String],
      default: [],
    },
    isPinned: {
      type: Boolean,
      default: false,
    },
    color: {
      type: String,
      default: '#ffffff',
    },
    userId: {
      type: String,
      required: [true, 'User ID is required'],
    },
  },
  {
    timestamps: true, // Automatically creates createdAt and updatedAt fields
  }
);

// Create indexes for better query performance
NoteSchema.index({ userId: 1, createdAt: -1 });
NoteSchema.index({ userId: 1, isPinned: -1 });

// Prevent model recompilation during development
export default mongoose.models.Note || mongoose.model('Note', NoteSchema);
