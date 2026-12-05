export function createTodoList() {
  const todos = [];

  return {
    addTodo(title) {
      const todo = { id: todos.length + 1, title, completed: false };
      todos.push(todo);
      return todo;
    },
  };
}