import { createTodoList } from '../src/todo';

describe('Todo App', () => {
  let todoList;

  beforeEach(() => {
    todoList = createTodoList();
  });

  describe('addTodo', () => {
    test('adds a todo with id, title, completed=false', () => {
      const todo = todoList.addTodo('공부하기');
      expect(todo).toEqual({ id: 1, title: '공부하기', completed: false });
    });

    test('assigns incremental ids', () => {
      todoList.addTodo('첫 번째');
      const second = todoList.addTodo('두 번째');
      expect(second.id).toBe(2);
    });
  });

    describe('getTodos', () => {
    test('returns empty array initially', () => {
      expect(todoList.getTodos()).toEqual([]);
    });

    test('returns all added todos', () => {
      todoList.addTodo('첫 번째');
      todoList.addTodo('두 번째');
      expect(todoList.getTodos()).toEqual([
        { id: 1, title: '첫 번째', completed: false },
        { id: 2, title: '두 번째', completed: false },
      ]);
    });
  });
});