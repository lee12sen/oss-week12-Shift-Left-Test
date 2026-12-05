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

    test('returns a copy so external changes do not affect the list', () => {
      todoList.addTodo('원본');
      const result = todoList.getTodos();
      result.push({ id: 99, title: '외부 추가', completed: false });
      expect(todoList.getTodos()).toHaveLength(1);
    });
  });

  describe('getTodoById', () => {
    test('returns the todo with the given id', () => {
      todoList.addTodo('첫 번째');
      todoList.addTodo('두 번째');
      expect(todoList.getTodoById(2)).toEqual({ id: 2, title: '두 번째', completed: false });
    });

    test('returns undefined for a non-existent id', () => {
      todoList.addTodo('첫 번째');
      expect(todoList.getTodoById(999)).toBeUndefined();
    });
  });

  describe('updateTodo', () => {
    test('updates the title of the given todo', () => {
      todoList.addTodo('원래 제목');
      const updated = todoList.updateTodo(1, '수정된 제목');
      expect(updated).toEqual({ id: 1, title: '수정된 제목', completed: false });
      expect(todoList.getTodoById(1).title).toBe('수정된 제목');
    });

    test('does not change other todos', () => {
      todoList.addTodo('첫 번째');
      todoList.addTodo('두 번째');
      todoList.updateTodo(1, '수정됨');
      expect(todoList.getTodoById(2).title).toBe('두 번째');
    });

    test('throws for a non-existent id', () => {
      expect(() => todoList.updateTodo(999, '없음')).toThrow('Todo not found');
    });
  });

  describe('toggleTodo', () => {
    test('marks an incomplete todo as completed', () => {
      todoList.addTodo('할 일');
      const toggled = todoList.toggleTodo(1);
      expect(toggled.completed).toBe(true);
    });

    test('marks a completed todo as incomplete when toggled again', () => {
      todoList.addTodo('할 일');
      todoList.toggleTodo(1);
      const toggled = todoList.toggleTodo(1);
      expect(toggled.completed).toBe(false);
    });

    test('throws for a non-existent id', () => {
      expect(() => todoList.toggleTodo(999)).toThrow('Todo not found');
    });
  });

  describe('deleteTodo', () => {
    test('removes the todo with the given id and returns it', () => {
      todoList.addTodo('첫 번째');
      todoList.addTodo('두 번째');
      const deleted = todoList.deleteTodo(1);
      expect(deleted).toEqual({ id: 1, title: '첫 번째', completed: false });
      expect(todoList.getTodos()).toEqual([{ id: 2, title: '두 번째', completed: false }]);
    });

    test('does not reuse ids after deletion', () => {
      todoList.addTodo('첫 번째');
      todoList.addTodo('두 번째');
      todoList.deleteTodo(2);
      const added = todoList.addTodo('세 번째');
      expect(added.id).toBe(3);
    });

    test('throws for a non-existent id', () => {
      expect(() => todoList.deleteTodo(999)).toThrow('Todo not found');
    });
  });
});