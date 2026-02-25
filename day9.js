console.log("start");

setTimeout(() => {
    console.log("Inside Timeout.")
}, 2000);

console.log("End")

function fetchData(){
    return new Promise((resolve, reject) => {
        let success = false;

        if (success) {
            resolve("Data resolved");
        }
        else reject("Data rejected")
    })
}

function checkAge(age) {
    if (age<18) {
        throw new Error("Underage");
    }
    else return "Access granted";

}

try{
    console.log(checkAge(14));
} catch(error){
    console.log(error.message);
}

function dividernumbers(a,b){
    if (b == 0) {
        throw new Error("Cannot divide zero");
    }
    else return a/b;
}

try{
    console.log(dividernumbers(10,0));
}catch(error){
    console.log(error.message)
}