import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  activity: { type: String, required: true, trim: true },
  userId: { type: String, required: true }, // the Supabase id of the task's owner
});

// In development Next.js reloads this file often. Reuse the model if it already exists,
// otherwise Mongoose throws "Cannot overwrite `Task` model once compiled".
const Task = mongoose.models.Task || mongoose.model('Task', taskSchema);

export default Task;
