let isLoggedIn = false;

if (!isLoggedIn) {
  console.log("Please login");
  
}

console.log(!isLoggedIn);
let age = 25;
console.log(age > 18 ? "Adult" : "Minor");

let users = [
    {name:"Mike", access:"admin", isLoggedIn: true, isVerified: true},
    {name:"belle", access:"editor",isLoggedIn: true, isVerified: false},
    {name:"Mike", access:"client",isLoggedIn: false, isVerified: false}
];

function checkAccess(person) {
    if (person.access =="admin") {
        return "Full Access";
    }
    else if(person.access == "editor"){
        return "Edit Access";
    }
    else return "Read Only";
}
function checkLogin(isLoggedIn, isVerified){
    if (isLoggedIn && isVerified){
        return "Welcome";
    }
    else if(isLoggedIn && !isVerified){
        return "Email Verified."
    }
    else return "Pleas Login    "
}
users.forEach(user => console.log(user.name + " is " + checkAccess(user)));

users.forEach(user =>console.log(user.name + " is " + checkLogin(user.isLoggedIn, user.isVerified)))