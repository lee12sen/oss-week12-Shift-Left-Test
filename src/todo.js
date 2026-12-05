export function createTodoList() {
  const todos = [];
  let nextId = 1;

  return {
    addTodo(title) {
      const todo = { id: nextId++, title, completed: false };
      todos.push(todo);
      return todo;
    },

    getTodos() {
      return [...todos];
    },

    getTodoById(id) {
      return todos.find((todo) => todo.id === id);
    },

    updateTodo(id, title) {
      const todo = todos.find((todo) => todo.id === id);
      if (!todo) {
        throw new Error('Todo not found');
      }
      todo.title = title;
      return todo;
    },
  };
}
