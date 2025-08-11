const fs = require('fs');

function readTodos() {
  try {
    const data = fs.readFileSync('./storage.json', 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

/**
 * Clears the todo items by overwriting the contents of the storage.json file with an empty array.
 * @function clearTodoItems
 * @returns {void}
 */
function clearTodoItems() {
  fs.writeFile('./storage.json', '[]', 'utf8', (err) => {
    if (err) {
      console.error('Error clearing storage.json', err);
      return;
    }
    console.log('Data cleared from storage.json');
  });
}

function addTodoItem(todo) {
  fs.readFile('./storage.json', 'utf8', (err, data) => {
    if (err) {
      // если файла нет — создаём новый массив
      const todos = [todo];
      fs.writeFile('./storage.json', JSON.stringify(todos), 'utf8', (err) => {
        if (err) console.error(err);
        else console.log('Data saved to storage.json');
      });
      return;
    }
    const jsonData = JSON.parse(data);
    jsonData.push(todo);
    fs.writeFile('./storage.json', JSON.stringify(jsonData), 'utf8', (err) => {
      if (err) {
        console.error(err);
        return;
      }
      console.log('Data saved to storage.json');
    });
  });
}

/**
 * Удаляет задачу из списка по её ID.
 *
 * @function deleteTodoItem
 * @param {string} id - Уникальный идентификатор задачи.
 * @returns {boolean} true, если задача была удалена, иначе false.
 */
function deleteTodoItem(id) {
  try {
    const data = fs.readFileSync('./storage.json', 'utf8');
    let todos = JSON.parse(data);
    const initialLength = todos.length;
    todos = todos.filter(todo => todo.id !== id);

    if (todos.length === initialLength) {
      return false; // Задача с таким ID не найдена
    }

    fs.writeFileSync('./storage.json', JSON.stringify(todos), 'utf8');
    console.log(`Todo with ID ${id} has been deleted`);
    return true;
  } catch (error) {
    console.error('Error deleting todo:', error);
    return false;
  }
}

module.exports = { addTodoItem, clearTodoItems, readTodos, deleteTodoItem };
