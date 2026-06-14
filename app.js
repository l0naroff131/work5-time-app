const express = require('express');

const app = express();

app.get('/time', (req, res) => {
  res.json({
    time: Math.floor(Date.now() / 1000)
  });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;

  app.listen(port, () => {
    console.log(`App is running on port ${port}`);
  });
}

module.exports = app;
