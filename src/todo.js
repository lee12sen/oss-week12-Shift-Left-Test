export function createTodoList() {
  const todos = [];
  let nextId = 1;

  const findTodo = (id) => todos.find((todo) => todo.id === id);

  const getTodoOrThrow = (id) => {
    const todo = findTodo(id);
    if (!todo) {
      throw new Error('Todo not found');
    }
    return todo;
  };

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
      const todo = getTodoOrThrow(id);
      todo.title = title;
      return todo;
    },

    toggleTodo(id) {
      const todo = getTodoOrThrow(id);
      todo.completed = !todo.completed;
      return todo;
    },

    deleteTodo(id) {
      const index = todos.findIndex((todo) => todo.id === id);
      if (index === -1) {
        throw new Error('Todo not found');
      }
      const [deleted] = todos.splice(index, 1);
      return deleted;
    },
  };
}
