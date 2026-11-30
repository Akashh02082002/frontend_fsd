let cart =[
    {id:1,name:"Laptop",price:45000,quantity:1},
    {id:2,name:"Mouse",price:500,quantity:2},
    {id:3,name:"Keyboard",price:1500,quantity:1}
];

// display all products using for each()
cart.forEach(element => {
    console.log(element);
});

// find a product using find()
let productid = cart.find(element=>element.id==1)
console.log(productid)

// filter the product above 1000 using filter()
console.log(cart.filter(item=>item.price>1000))

// calaculate total cart amount using reduce()
let total=cart.reduce((sum,n)=>sum+n.price,0)
console.log(total)

// adding new product using push()
cart.push({id:4,name:"RAM",price:7500,quantity:2})
console.log(cart)

// remove a product using a filter() or splice()
cart.splice(3)
console.log(cart)

// checkwhether any product price above 40000 using some
console.log(cart.some(element=>element.price>40000))

// check whether all products have quantity greater than zero using every()
console.log(cart.every(element=>(element.quantity>1)))