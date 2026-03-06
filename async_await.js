function fakeFetchUser(userId){
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            if (typeof userId !== "number"){
                reject(new Error("userId must be a number"));
                return;
            }
            resolve({ id: userId, name: userId === 1 ? "Amina" : "Chidi" });
        }, 3000)
    });
}

async function runsequential(){
    const u1 = await fakeFetchUser(1);
    const u2 = await fakeFetchUser(2);

    console.log("user:", u1, u2);
    console.log("waiting for async");
}

fakeFetchUser(1).then((response) => console.log(response));
console.log("awaiting for response");