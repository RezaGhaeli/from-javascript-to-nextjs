import TodoList from './components/TodoList';
import RequireLogin from './components/RequireLogin';

export default function HomePage() {
  return (
    <RequireLogin>
      <TodoList />
    </RequireLogin>
  );
}
