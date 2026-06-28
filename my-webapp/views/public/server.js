const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to restrict access to working hours (Mon–Fri, 9–17)
function workingHoursMiddleware(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // Allow access
  } else {
    res.send('<h1> Sorry, the site is only available during working hours (Mon–Fri, 9–17).</h1>');
  }
}

// Apply middleware globally
app.use(workingHoursMiddleware);

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});
