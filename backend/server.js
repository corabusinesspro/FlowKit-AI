const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();

app.use(cors());
app.use(express.json());

app.get('/', (req,res)=>res.json({msg:'API running'}));

app.listen(3000, ()=>console.log('Server running'));