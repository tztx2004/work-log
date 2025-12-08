'use client';

import * as s from './sideBar.css';

export default function SideBar() {
  return (
    <div className={s.container}>
      {/* 로고 영역 */}
      <div className={s.logo}>
        <span>⏱️</span>
      </div>

      {/* 네비게이션 */}
      <nav className={s.navigation}>
        <div className={`${s.navItem} ${s.navItemActive}`}>
          <div className={s.icon}>
            <svg
              width='20'
              height='20'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path d='M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' />
              <polyline points='9 22 9 12 15 12 15 22' />
            </svg>
          </div>
          <span>MAIN</span>
        </div>
      </nav>
    </div>
  );
}
