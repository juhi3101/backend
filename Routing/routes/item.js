/// ye file sare item specific routes ko store kregi

const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
    res.send("got a GET Request")
 // res.sendFile('./dummy.html',{root:__dirname});
});


// GET all
router.get('/item', (req, res) => {
  res.json({x:1, y:2, z:3});
});



// POST new item
router.post('/item', (req, res) => {
  res.send("got a POST request to create item");
});

// PUT update item
router.put('/item/:id', (req, res) => {
  res.send(`got a PUT request to update item ${req.params.id}`);
});

// DELETE item
router.delete('/item/:id', (req, res) => {
  res.send(`got a DELETE request for item ${req.params.id}`);
});

module.exports = router;