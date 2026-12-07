const products = [
    {
        id: 1,
        name: "Laptop",
        price: 2000,
        category: "electronics",
        amount: 20
    },
    {
        id: 2,
        name: "Phone",
        price: 1000,
        category: "electronics",
        amount: 2
    },
    {
        id: 3,
        name: "Book",
        price: 20,
        category: "book",
        amount: 10
    },
    {
        id: 4,
        name: "Keyboard",
        price: 100,
        category: "electronics",
        amount: 0
    },
    {
        id: 5,
        name: "Mouse",
        price: 50,
        category: "accessory",
        amount: 15
    }
];

console.log("===== PRODUCT LIST =====");

for (const product of products) {
    console.log(
        `ID: ${product.id} | ${product.name} | $${product.price} | ${product.category} | quantity: ${product.amount}`
    );
}

console.log("\n===== PRODUCT ALREADY =====");

for (const product of products) {
    if (product.amount > 0) {
        console.log(product.name);
    }
}

console.log("\n===== PRODUCT NULL  =====");

for (const product of products) {
    if (product.amount === 0) {
        console.log(product.name);
    }
}

let totalAmount = 0;

for (const product of products) {
    totalAmount += product.amount;
}

let totalValue = 0;

for (const product of products) {
    totalValue += product.price * product.amount;
}

let totalPrice = 0;

for (const product of products) {
    totalPrice += product.price;
}

let averagePrice = totalPrice / products.length;


console.log("\n===== THỐNG KÊ =====");
console.log("Tổng số lượng:", totalAmount);
console.log("Tổng giá trị kho:", totalValue);
console.log("Giá trung bình:", averagePrice);

let mostExpensive = products[0];

for (const product of products) {
    if (product.price > mostExpensive.price) {
        mostExpensive = product;
    }
}

console.log("\n===== MOST EXPENSIVE =====");
console.log(
    `${mostExpensive.name} - $${mostExpensive.price}`
);

let mostAmount = products[0];

for (const product of products) {
    if (product.amount > mostAmount.amount) {
        mostAmount = product;
    }
}

console.log("\n===== MOST AMOUNT =====");
console.log(
    `${mostAmount.name} - ${mostAmount.amount} sản phẩm`
);

console.log("\n===== SEARCH BY ID =====");

for (const product of products) {
    if (product.id === 3) {
        console.log(
            `${product.name} - $${product.price} - ${product.category} - ${product.amount}`
        );
    }
}

const category = "electronics";

console.log("\n===== ELECTRONICS =====");

for (const product of products) {
    if (product.category === category) {
        console.log(product.name);
    }
}

let electronics = 0;
let book = 0;
let accessory = 0;

for (const product of products) {

    if (product.category === "electronics") {
        electronics++;
    } 
    else if (product.category === "book") {
        book++;
    } 
    else if (product.category === "accessory") {
        accessory++;
    }

}

console.log("\n===== CATEGORY =====");
console.log("Electronics:", electronics);
console.log("Book:", book);
console.log("Accessory:", accessory);

console.log("\n===== PHÂN LOẠI =====");

for (const product of products) {

    if (product.price >= 1000) {
        console.log(`${product.name} → Cao cấp`);
    } 
    else if (product.price >= 100) {
        console.log(`${product.name} → Trung bình`);
    } 
    else {
        console.log(`${product.name} → Giá rẻ`);
    }

}