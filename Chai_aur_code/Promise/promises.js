const promiseOne = new Promise(function (resolve, reject) {

    setTimeout(() => {
        let error = true;
        if (!error) {
            resolve("Success") // when successful
        } else {
            reject("Error: Something Went Wrong") // when unsuccessful
        }
    }, 2000);

})

promiseOne
    .then((value) => {
        console.log(value)
    }).catch((error) => {
        console.log(error)
    }).finally(() => {
        console.log("The Promise is either resolved or rejected")
    })


// async function getAllUsers() {
//     try {
//         const responses = fetch('https://api.github.com/users/hiteshchoudhary')
//         const data = (await responses).json()
//         console.log(data);
//     } catch (error) {
//         console.log('Error');
//     }
// }

// getAllUsers()


// Using then catch

fetch('https://api.github.com/users/vrajkmrpatel')
.then((response)=>{
    return response.json()
}).then((data)=>{
    console.log(data);
})
.catch((error)=>{
    console.log(error);
})
