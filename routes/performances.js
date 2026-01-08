// routes/performances.js
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/performances.json');

// Чтение данных
const readData = () => {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8'); // Важно: 'utf-8'
    return JSON.parse(raw);
  } catch {
    return []; // если файла нет или пусто
  }
};

// Запись данных
const writeData = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8'); // Важно: 'utf-8'
};

module.exports = (app) => {

  // GET /performances - получить все спектакли
  app.get('/performances', (req, res) => {
    res.json(readData());
  });

  // GET /performances/:id - получить конкретный спектакль
  app.get('/performances/:id', (req, res) => {
    const item = readData().find(p => p.id === req.params.id);
    if (!item) return res.status(404).json({ error: 'Спектакль не найден' });
    res.json(item);
  });

  // POST /performances - добавить новый спектакль
  app.post('/performances', (req, res) => {
    const data = readData();
    const newItem = {
      id: Date.now().toString(),
      ...req.body
    };
    data.push(newItem);
    writeData(data);
    res.status(201).json(newItem);
  });

  // PUT /performances/:id - полностью обновить спектакль
  app.put('/performances/:id', (req, res) => {
    let data = readData();
    const index = data.findIndex(p => p.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Спектакль не найден' });

    data[index] = { id: req.params.id, ...req.body };
    writeData(data);
    res.json(data[index]);
  });

  // PATCH /performances/:id - частично обновить спектакль
  app.patch('/performances/:id', (req, res) => {
    let data = readData();
    const item = data.find(p => p.id === req.params.id);
    if (!item) return res.status(404).json({ error: 'Спектакль не найден' });

    Object.assign(item, req.body);
    writeData(data);
    res.json(item);
  });

  // DELETE /performances/:id - удалить спектакль
  app.delete('/performances/:id', (req, res) => {
    let data = readData();
    const item = data.find(p => p.id === req.params.id);
    if (!item) return res.status(404).json({ error: 'Спектакль не найден' });

    data = data.filter(p => p.id !== req.params.id);
    writeData(data);
    res.json({ message: 'Спектакль удалён' });
  });

};
