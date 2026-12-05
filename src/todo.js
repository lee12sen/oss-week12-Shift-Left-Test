export function createTodoList() {
  const todos = [];
  let nextId = 1;

  const findTodo = (id) => todos.find((todo) => todo.id === id);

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
      return findTodo(id);
    },

    updateTodo(id, title) {
      const todo = findTodo(id);
      if (!todo) {
        throw new Error('Todo not found');
      }
      todo.title = title;
      return todo;
    },

    toggleTodo(id) {
      const todo = findTodo(id);
      if (!todo) {
        throw new Error('Todo not found');
      }
      todo.completed = !todo.completed;
      return todo;
    },
  };
}
