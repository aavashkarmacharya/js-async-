/*
   callback function
const allnum = [5, -5, 3, -9, 10, 55];
const clock = document.getElementById("clock");

var addn = prompt("enter a number");
addn = addn?? 0;
allnum.push(parseInt(addn));

const posnum = removeneg(allnum , (x) => x>= 0);
 function removeneg(numarr , calledfunction) {
    const posarr = [];
    for(const n  of numarr){
        if(calledfunction(n)){
            posarr.push(n);
        }

    }
    return posarr;

}
console.log(allnum);
console.log(posnum);
 function testfunction(){
    console.log("hello ");
}
setTimeout(testfunction, 1000);
function timefunction(){
    const time = new Date();
 clock.innerHTML = 
    time.getHours() + ":" + time.getMinutes() + ":" + time.getSeconds();
 
}
setInterval(timefunction , 1000);
*/
/*function firstpromise(){
return  new Promise((resolve, reject) =>{
    setTimeout(() => {
        const val = true;
if(val){
    resolve("You kept your promise");
}
reject("You didnt keep your promise");
}, 5000);
}
);
}
function secondpromise(){
return  new Promise((resolve, reject) =>{
    const val = false;
    if(val){
        resolve("you kept your second promise 😃");

    }
    reject("you didnt keep your second promise 😟");
});}



firstpromise().then(value => {console.log(value); return secondpromise();}).then(value => {
    console.log(value); 
        console.log("you kept all your promise 😊");
    }
).catch(value => console.error(value));



 function myfunction(){

    let promise1 =  new Promise((resolve, reject) =>{
        const val = false;
     if(val){
            resolve("You kept your promoise");
        }
        reject("you didnt keep your promise");
    });
return promise1;
} 
myfunction().then(value => {
    console.log(value);
}).catch(value =>{
    console.log(value);
});

/*function drinkwater(){
    return new Promise((resolve, reject) => {
    setTimeout(() => {
       const val = true;
       if(val){
resolve("You drank water 💧");
       } 
       reject("you didn't drink water 💔");
    }, 1000);
}
);
}

function eatfood(){
     let val =prompt("did you eat food or nah?");
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(val.toLowerCase() === "yes"|| "true"){
                resolve("You ate your food 🍚🍣🍟");
            }
            reject("you didnt eat your food 😡💢, for a guy as untrustworthy as you i wont believe u drank your water either ");

        }, 3500);
    }


    )
}

eatfood().then(value => {
    console.log(value); return drinkwater();
}).then(value => {
    console.log(value);
    console.log("You did everything niceeee 👍");
}).catch( value =>  console.log(value));


let mypromise = new Promise((resolve, reject) =>{
    const val = prompt("did you keep your promise");
    if(val.toLowerCase()=== "yes"|| "true"){
        resolve(" you kept your first promise");
    }
    reject("damn");
});


function mysecondpromise(){

return new Promise(function(resolve, reject){
setTimeout(() => {
    const val = true;
if(val){
    resolve("you kept your second promise as well");
}
reject("you didnt keep your second promise");
}, 3000);
});
}
mypromise.then(value => {
    console.log(value);
    return mysecondpromise();
}).then(value => {
    console.log(value);
    setTimeout(() => {
        console.log("You kept all your promises 👍");
    }, 2000);
}).catch(value => {console.error(value); 
console.log("why didnt u keep your promises man 💔");
});

*/
//async and await

function cookfood(){
    return new Promise((resolve, reject)=>{
const val = false;
if(val){
    resolve("You cooked food");
}
reject("you didnt cook food");

});
}
async function checking() {
    try{
    let x = await cookfood();
    console.log(x);
    }
    catch(y){
        console.log(y);
    }
}
checking();
