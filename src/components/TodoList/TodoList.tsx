'use client';

import * as s from './todoList.css';

import { useState, KeyboardEvent } from 'react';

import useTodoList from './useTodoList';
import TodoItem from './TodoItem';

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
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
            />
          ))
        )}
      </div>
    </div>
  );
}
