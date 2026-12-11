import dbConnect from '@/lib/mongodb';
import Task from '@/models/Task';
import getUser from '@/lib/getUser';

// Every query below looks for { _id: id, userId: user.id }:
// a task that is not yours is "not found", so you can never read, change or delete it.

// GET /api/tasks/:id -> one of your tasks
export async function GET(request, { params }) {
  const user = await getUser(request);
  if (!user) {
    return Response.json({ error: 'Please log in' }, { status: 401 });
  }

  const { id } = await params;
  await dbConnect();

  try {
    const task = await Task.findOne({ _id: id, userId: user.id });
    if (!task) {
      return Response.json({ error: 'Task not found' }, { status: 404 });
    }
    return Response.json(task);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}

// PUT /api/tasks/:id -> change one of your tasks
export async function PUT(request, { params }) {
  const user = await getUser(request);
  if (!user) {
    return Response.json({ error: 'Please log in' }, { status: 401 });
  }

  const { id } = await params;
  await dbConnect();
  const body = await request.json();

  try {
    const task = await Task.findOneAndUpdate(
      { _id: id, userId: user.id },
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

// DELETE /api/tasks/:id -> remove one of your tasks
export async function DELETE(request, { params }) {
  const user = await getUser(request);
  if (!user) {
    return Response.json({ error: 'Please log in' }, { status: 401 });
  }

  const { id } = await params;
  await dbConnect();

  try {
    const task = await Task.findOneAndDelete({ _id: id, userId: user.id });
    if (!task) {
      return Response.json({ error: 'Task not found' }, { status: 404 });
    }
    return Response.json({ message: 'Task deleted' });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
