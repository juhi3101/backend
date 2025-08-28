const express = require('express')
const router = express.Router()


router.get('/', (req,res) => {
    res.send('Birds Home Page')
})

router.get('/about',(req,res) =>{
    res.send("about birds")
})

module.exports = router;