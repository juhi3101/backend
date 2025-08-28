
const express = require('express')
const app = express()
const port = 3000

const item = require('./routes/item');

const birds = require('./routes/birds');

app.use('/api', item);

app.use('/filler' , birds);




app.listen(port, () => {
  console.log(`running listening on port ${port}`);
});
