import dbConnect from '@/lib/mongodb';
import Task from '@/models/Task';

// GET /api/tasks -> every task
export async function GET() {
  await dbConnect();
  const tasks = await Task.find();
  return Response.json(tasks);
}

// POST /api/tasks -> create a task from the JSON body { activity }
export async function POST(request) {
  await dbConnect();
  const body = await request.json();

  try {
    const task = await Task.create({ activity: body.activity });
    return Response.json(task, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
