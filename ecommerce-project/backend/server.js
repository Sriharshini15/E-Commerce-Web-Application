
const express=require('express');
const app=express();
app.use(express.json());
app.get('/api/products',(req,res)=>res.json([{name:'Laptop',price:50000}]));
app.listen(5000,()=>console.log('Server running on 5000'));
