'use client';

import { useState, KeyboardEvent } from 'react';
import { useTodoList } from './useTodoList';
import * as s from './todoList.css';

export default function TodoList() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodoList();
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      addTodo(inputValue);
      setInputValue('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  return (
    <div className={s.container}>
      {/* 헤더 */}
      <div className={s.header}>할 일</div>

      {/* 입력 폼 */}
      <div className={s.inputForm}>
        <input
          type='text'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder='새로운 할일을 입력하세요...'
          className={s.input}
        />
        <button onClick={handleAddTodo} className={s.addButton}>
          추가
        </button>
      </div>

      {/* 할일 목록 */}
      <div className={s.todoList}>
        {todos.length === 0 ? (
          <div className={s.emptyState}>아직 할일이 없습니다.</div>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className={`${s.todoItem} ${
                todo.completed ? s.todoItemCompleted : ''
              }`}
            >
              {/* 체크박스 */}
              <div className={s.checkboxWrapper}>
                <input
                  type='checkbox'
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className={s.checkbox}
                />
              </div>

              {/* 할일 텍스트 */}
              <div
                className={`${s.todoText} ${
                  todo.completed ? s.todoTextCompleted : ''
                }`}
              >
                {todo.text}
              </div>

              {/* 삭제 버튼 */}
              <button
                onClick={() => deleteTodo(todo.id)}
                className={s.deleteButton}
                aria-label='삭제'
              >
                <svg
                  width='16'
                  height='16'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                >
                  <polyline points='3 6 5 6 21 6' />
                  <path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' />
                  <line x1='10' y1='11' x2='10' y2='17' />
                  <line x1='14' y1='11' x2='14' y2='17' />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
