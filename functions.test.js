jest.mock('fs');
const fs = require('fs');
const { addTodoItem, deleteTodoItem } = require('./functions');

describe('addTodoItem', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it('should add a todo item to the storage file', () => {
    const existingData = JSON.stringify([{ id: 1, task: 'Complete assignment' }]);
    fs.readFile.mockImplementation((path, encoding, callback) => {
      callback(null, existingData);
    });

    const newData = [{ id: 1, task: 'Complete assignment' }, { id: 2, task: 'Buy groceries' }];
    fs.writeFile.mockImplementation((path, data, encoding, callback) => {
      expect(path).toBe('./storage.json');
      expect(data).toBe(JSON.stringify(newData));
      expect(encoding).toBe('utf8');
      callback(null);
    });

    addTodoItem({ id: 2, task: 'Buy groceries' });

    expect(fs.readFile).toHaveBeenCalledWith('./storage.json', 'utf8', expect.any(Function));
    expect(fs.writeFile).toHaveBeenCalledWith('./storage.json', JSON.stringify(newData), 'utf8', expect.any(Function));
  });
});

describe('deleteTodoItem', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it('должен удалять задачу по ID', () => {
    const initialTodos = [
      { id: '1', title: 'Task 1', completed: false },
      { id: '2', title: 'Task 2', completed: true }
    ];

    fs.readFileSync.mockReturnValue(JSON.stringify(initialTodos));

    fs.writeFileSync.mockImplementation((path, data) => {
      const updatedTodos = JSON.parse(data);
      expect(updatedTodos).toHaveLength(1);
      expect(updatedTodos[0].id).toBe('2');
    });

    const result = deleteTodoItem('1');
    expect(result).toBe(true);
    expect(fs.readFileSync).toHaveBeenCalledWith('./storage.json', 'utf8');
    expect(fs.writeFileSync).toHaveBeenCalled();
  });

  it('должен вернуть false, если задачи с таким ID нет', () => {
    const todos = [{ id: '1', title: 'Task 1', completed: false }];
    fs.readFileSync.mockReturnValue(JSON.stringify(todos));

    const result = deleteTodoItem('999');
    expect(result).toBe(false);
    expect(fs.writeFileSync).not.toHaveBeenCalled();
  });
});
