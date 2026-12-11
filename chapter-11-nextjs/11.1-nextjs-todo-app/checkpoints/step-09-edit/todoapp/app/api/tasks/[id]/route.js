import dbConnect from '@/lib/mongodb';
import Task from '@/models/Task';

// GET /api/tasks/:id -> one task
export async function GET(request, { params }) {
  const { id } = await params;
  await dbConnect();

  try {
    const task = await Task.findById(id);
    if (!task) {
      return Response.json({ error: 'Task not found' }, { status: 404 });
    }
    return Response.json(task);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}

// PUT /api/tasks/:id -> change the task's activity
export async function PUT(request, { params }) {
  const { id } = await params;
  await dbConnect();
  const body = await request.json();

  try {
    const task = await Task.findByIdAndUpdate(
      id,
      { activity: body.activity },
      { returnDocument: 'after', runValidators: true }
    );
    if (!task) {
      return Response.json({ error: 'Task not found' }, { status: 404 });
    }
    return Response.json(task);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}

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
