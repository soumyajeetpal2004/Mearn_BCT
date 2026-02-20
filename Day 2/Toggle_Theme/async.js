/*/function sayBye() {
    console.log("Bye");
}

function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

greet("John", sayBye);

// Callback with setTimeout
function delayedGreet(name, callback) {
    setTimeout(() => {
        console.log("Hello " + name);
        callback();
    }, 5000);
}

delayedGreet("User! Welcome to our website", sayBye);/*/


// Create two functions:

function processOrder(callback) {
    setTimeout(() => {
        console.log("Order is being processed");
        callback();
    }, 5000);
}

function orderComplete() {
    console.log("Order Completed");
}

// Call the function
processOrder(orderComplete);

function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data fetched");
        }, 5000); // 5 seconds delay
    });
}

async function getData() {
    console.log("Fetching data...");
    let result = await fetchData();
    console.log(result);
}

getData();

