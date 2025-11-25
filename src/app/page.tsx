import * as s from './page.css';
import { SideBar, Timer } from '@/components';

export default function Home() {
  return (
    <div className={s.container}>
      <SideBar />

      <Timer />
    </div>
  );
}
