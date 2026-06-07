
const products=[{name:'Laptop',price:50000},{name:'Phone',price:20000}];
document.getElementById('products').innerHTML=products.map(p=>`<div class='product'><h3>${p.name}</h3><p>₹${p.price}</p><button>Add to Cart</button></div>`).join('');
