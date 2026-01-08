process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

// app.js
const framework = require('./framework'); 
const bodyParser = require('./middleware/bodyParser');
const errorHandler = require('./middleware/errorHandler');

const hallsRoutes = require('./routes/halls');
const performancesRoutes = require('./routes/performances');

const app = framework();

app.use(bodyParser);       // подключаем bodyParser

hallsRoutes(app);          // маршруты halls
performancesRoutes(app);   // маршруты performances

app.use(errorHandler);     // обработка ошибок

app.listen(3000, () => console.log('🚀 Server started on http://localhost:3000'));
