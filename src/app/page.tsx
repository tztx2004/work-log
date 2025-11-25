import * as s from './page.css';
import { SideBar, Timer, TodoList } from '@/components';

export default function Home() {
  return (
    <div className={s.container}>
      <SideBar />

      <main className={s.mainContent}>
        <Timer />
        <TodoList />
      </main>
    </div>
  );
}
