jest.mock('fs');
const fs = require('fs');
const { clearTodoItems } = require('./functions');

describe('clearTodoItems', () => {
  afterEach(() => {
    jest.resetAllMocks();
    if (console.log.mockRestore) console.log.mockRestore();
    if (console.error && console.error.mockRestore) console.error.mockRestore();
  });

  it('should clear the data in storage.json and log a message', (done) => {
    fs.writeFile.mockImplementation((path, data, encoding, callback) => {
      // имитируем успешную запись
      callback(null);
    });

    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    clearTodoItems();

    process.nextTick(() => {
      expect(fs.writeFile).toHaveBeenCalledWith('./storage.json', '[]', 'utf8', expect.any(Function));
      expect(logSpy).toHaveBeenCalledWith('Data cleared from storage.json');
      logSpy.mockRestore();
      done();
    });
  });

  it('should handle errors when writing to storage.json', (done) => {
    const error = new Error('Write error');
    fs.writeFile.mockImplementation((path, data, encoding, callback) => {
      callback(error);
    });

    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    clearTodoItems();

    process.nextTick(() => {
      expect(fs.writeFile).toHaveBeenCalled();
      expect(errorSpy).toHaveBeenCalled(); // убедимся, что ошибка прошла в console.error
      errorSpy.mockRestore();
      done();
    });
  });
});
