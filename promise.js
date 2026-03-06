function delay(ms){
    return new Promise((resolve) => {
        setTimeout(() => resolve (`Waited ${ms}ms`), ms);
    });
}

delay(2000)
.then((response) =>{
    console.log(response);
});

console.log("In the mean time, we continue other things");


//EXERCISE:
function mightFail(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error("Boom! Something went wrong."));
      else resolve("All good.");
    }, 2000);
  });
}



mightFail(true)
.then(result => {
    console.log(result)
})
.catch(error => {
    console.error(error.message)
});