function formatValue (value: unknown) {
    if(typeof value === "string") {
        const result = value.toUpperCase();
        return result;
    }
    else if(typeof value === "number") {
        const result = value * 10;
        return result
    }
    else if(typeof value === "boolean") {
        return !value;
    }
};
formatValue("Nawaz");



function getLength(value: string | any[]): number {
    if(typeof value === "string") {
        const result = value.length;
        return result
    }
    else if(Array.isArray(value)) {
        const result = value.length;
        return result;
    }
    return 0;
};
getLength([10, 20, 30, 40]);



class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age
    }

    getDetails() {
        const result = [`Name: ${this.name}, Age: ${this.age}`];
        return result;
    }
};
const person1 = new Person("John Doe", 30);
person1.getDetails();
const person2 = new Person("Alice", 25)
person2.getDetails();



interface Item {
    title: string;
    rating: number;
};
const book = [
    { title: 'Book A', rating: 4.5 },
    { title: 'Book B', rating: 3.2 },
    { title: 'Book C', rating: 5.0 },
];
const filterByRating = (items: Item[]) : Item[] => {
    const result = items.filter(item => item.rating >=4);
    return result;
};
filterByRating(book);



interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
};
const users : User[] = [
  { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
  { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
  { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
];
const filterActiveUsers = (items: User[]) : User[] => {
    const result = items.filter(item => item.isActive === true);
    return result;
};
filterActiveUsers(users);



interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
};
const myBook: Book = {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    publishedYear: 1925,
    isAvailable: true,
};
const printBookDetails = (book: Book) => {
    const bookIsAvailable = book.isAvailable ? "Yes" : "No";
    const result = (`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${bookIsAvailable}`);
    return result;
};
printBookDetails(myBook);



function getUniqueValues(array1: (string | number)[], array2: (string | number)[]) {
    return Array.from(new Set([...array1, ...array2]));    
};

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
getUniqueValues(array1, array2);



interface Product {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
};
const products = [
    { name: 'Pen', price: 10, quantity: 2 },
    { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
    { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];
const  calculateTotalPrice = (products: Product[]): number => {
    if (products.length === 0) {
        return 0;
    }

    const total = products.reduce((accumulator, product) => {
        let productTotal = product.price * product.quantity;

        if (product.discount !== undefined) {
        const discountAmount = productTotal * (product.discount / 100);
        productTotal -= discountAmount;
        }

        return accumulator + productTotal;
    }, 0);

  return total;
};
const result = calculateTotalPrice(products);
console.log(result);


