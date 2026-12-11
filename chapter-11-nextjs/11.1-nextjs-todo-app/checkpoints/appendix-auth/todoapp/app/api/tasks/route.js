import dbConnect from '@/lib/mongodb';
import Task from '@/models/Task';
import getUser from '@/lib/getUser';

// GET /api/tasks -> the logged-in user's tasks only
export async function GET(request) {
  const user = await getUser(request);
  if (!user) {
    return Response.json({ error: 'Please log in' }, { status: 401 });
  }

  await dbConnect();
  const tasks = await Task.find({ userId: user.id });
  return Response.json(tasks);
}

// POST /api/tasks -> create a task that belongs to the logged-in user
export async function POST(request) {
  const user = await getUser(request);
  if (!user) {
    return Response.json({ error: 'Please log in' }, { status: 401 });
  }

  await dbConnect();
  const body = await request.json();

  try {
    const task = await Task.create({ activity: body.activity, userId: user.id });
    return Response.json(task, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
