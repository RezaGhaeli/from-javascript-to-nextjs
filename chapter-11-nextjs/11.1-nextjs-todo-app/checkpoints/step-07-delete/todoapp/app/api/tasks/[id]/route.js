import dbConnect from '@/lib/mongodb';
import Task from '@/models/Task';

// DELETE /api/tasks/:id -> remove the task
export async function DELETE(request, { params }) {
  const { id } = await params;
  await dbConnect();

  try {
    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      return Response.json({ error: 'Task not found' }, { status: 404 });
    }
    return Response.json({ message: 'Task deleted' });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
