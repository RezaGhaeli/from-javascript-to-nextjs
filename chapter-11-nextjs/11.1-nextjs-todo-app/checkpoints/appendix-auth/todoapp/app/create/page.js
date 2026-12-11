import CreateTask from '../components/CreateTask';
import RequireLogin from '../components/RequireLogin';

export const metadata = {
  title: 'Add a Task | Todo List Maker',
};

export default function CreatePage() {
  return (
    <RequireLogin>
      <CreateTask />
    </RequireLogin>
  );
}
