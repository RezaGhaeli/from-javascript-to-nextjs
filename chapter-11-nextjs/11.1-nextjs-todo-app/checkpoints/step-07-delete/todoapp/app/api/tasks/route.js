import dbConnect from '@/lib/mongodb';
import Task from '@/models/Task';

// GET /api/tasks -> every task
export async function GET() {
  await dbConnect();
  const tasks = await Task.find();
  return Response.json(tasks);
}
