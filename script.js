let users = JSON.parse(localStorage.getItem("users")) || [];


// REGISTER

function register(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let password=document.getElementById("password").value;


let user={
    name:name,
    email:email,
    password:btoa(password)
};


users.push(user);

localStorage.setItem(
    "users",
    JSON.stringify(users)
);


alert("Registration successful");

window.location.href="dashboard.html";

}



// LOGIN

function login(){

let email=document.getElementById("email").value;
let password=btoa(
document.getElementById("password").value
);


let user=users.find(
u=>u.email==email && u.password==password
);



if(user){

localStorage.setItem(
"user",
JSON.stringify(user)
);


window.location.href="dashboard.html";

}

else{

alert("Invalid email or password");

}

}