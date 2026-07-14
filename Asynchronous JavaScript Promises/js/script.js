
// Old Method
/*
fetch('https://jsonplaceholder.typicode.com/todos')
   .then((response) => response.json())
   .then((data) => console.log(data))

   */

async function getTodos() {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos');
    const data = await res.json();
    console.log(data);

    return data;
} 

const todos = getTodos();
console.log(todos);