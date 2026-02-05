const customers = [
    {
    "name": "Carl",
    "email": "carliscool@gmail.com", 
    "purchases": ["book", "pen", "notebook"]
    },
    {
    "name": "Sally", 
    "email": "sallyissuper@gmail.com", 
    "purchases": ["laptop", "mouse"]
    },
    {
    "name": "Tom", 
    "email": "tomisterrific@gmail.com", 
    "purchases": ["headphones", "speakers", "microphone"]
    }
];

// Add a new customer object to the customers array
customers.push({
    "name": "Lucy",
    "email": "lucyislovely@gmail.com",
    "purchases": ["tablet", "stylus"]
});
customers.shift(); // Remove the first customer from the array
customers[1].email = "tomistubular@gmail.com"; // Update Tom's email address
customers[0].purchases.push("charger"); // Add a new purchase to Sally's purchases
customers.forEach(customer => {
    console.log(`Customer Name: ${customer.name}, Email: ${customer.email}, Purchases: ${customer.purchases.length}`);
});



