const data = { name:"Sachin", age: 42 };

function fetchData(){

	return new Promise((resolve,reject) =>{
	
	setTimeout(()=>{
		resolve(data);
		},2000);
	
	})

}

fetchData().then(
data => {
	console.log("DATA:",data);
}).catch(err => {
	console.log("Error:", err);
})