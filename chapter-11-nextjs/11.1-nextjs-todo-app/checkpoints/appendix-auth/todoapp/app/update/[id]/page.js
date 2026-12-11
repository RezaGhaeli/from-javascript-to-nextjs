import EditTask from '../../components/EditTask';
import RequireLogin from '../../components/RequireLogin';

export const metadata = {
  title: 'Edit Task | Todo List Maker',
};

// The folder name [id] makes this a dynamic route: /update/abc123 -> id = 'abc123'
export default async function UpdatePage({ params }) {
  const { id } = await params;
  return (
    <RequireLogin>
      <EditTask id={id} />
    </RequireLogin>
  );
}
