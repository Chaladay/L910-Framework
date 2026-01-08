// routes/halls.js
const fs = require('fs').promises;
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'halls.json');

module.exports = (app) => {
  // GET /halls - все залы
  app.get('/halls', async (req, res) => {
    try {
      const data = await fs.readFile(dataPath, 'utf-8');
      res.json(JSON.parse(data));
    } catch (err) {
      res.status(500).json({ error: 'Ошибка сервера при чтении данных' });
    }
  });

  // GET /halls/:id - конкретный зал
  app.get('/halls/:id', async (req, res) => {
    try {
      const data = await fs.readFile(dataPath, 'utf-8');
      const halls = JSON.parse(data);
      const hall = halls.find(h => h.id === req.params.id);
      if (!hall) return res.status(404).json({ error: 'Зал не найден' });
      res.json(hall);
    } catch (err) {
      res.status(500).json({ error: 'Ошибка сервера при чтении данных' });
    }
  });

  // POST /halls - создать новый зал
  app.post('/halls', async (req, res) => {
    try {
      const data = await fs.readFile(dataPath, 'utf-8');
      const halls = JSON.parse(data);
      const newHall = { ...req.body, id: Date.now().toString() };
      halls.push(newHall);
      await fs.writeFile(dataPath, JSON.stringify(halls, null, 2));
      res.status(201).json(newHall);
    } catch (err) {
      res.status(500).json({ error: 'Ошибка сервера при создании зала' });
    }
  });

  // PUT /halls/:id - полностью обновить зал
  app.put('/halls/:id', async (req, res) => {
    try {
      const data = await fs.readFile(dataPath, 'utf-8');
      const halls = JSON.parse(data);
      const index = halls.findIndex(h => h.id === req.params.id);
      if (index === -1) return res.status(404).json({ error: 'Зал не найден' });
      halls[index] = { ...req.body, id: req.params.id };
      await fs.writeFile(dataPath, JSON.stringify(halls, null, 2));
      res.json(halls[index]);
    } catch (err) {
      res.status(500).json({ error: 'Ошибка сервера при обновлении зала' });
    }
  });

  // PATCH /halls/:id - частичное обновление
  app.patch('/halls/:id', async (req, res) => {
    try {
      const data = await fs.readFile(dataPath, 'utf-8');
      const halls = JSON.parse(data);
      const hall = halls.find(h => h.id === req.params.id);
      if (!hall) return res.status(404).json({ error: 'Зал не найден' });
      Object.assign(hall, req.body);
      await fs.writeFile(dataPath, JSON.stringify(halls, null, 2));
      res.json(hall);
    } catch (err) {
      res.status(500).json({ error: 'Ошибка сервера при частичном обновлении зала' });
    }
  });

  // DELETE /halls/:id
  app.delete('/halls/:id', async (req, res) => {
    try {
      const data = await fs.readFile(dataPath, 'utf-8');
      let halls = JSON.parse(data);
      const hall = halls.find(h => h.id === req.params.id);
      if (!hall) return res.status(404).json({ error: 'Зал не найден' });
      halls = halls.filter(h => h.id !== req.params.id);
      await fs.writeFile(dataPath, JSON.stringify(halls, null, 2));
      res.json({ message: 'Зал удалён' });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка сервера при удалении зала' });
    }
  });
};
