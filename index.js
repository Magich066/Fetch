// async function getInfo() {
// const data =  await fetch(
//     "https://api.github.com/repos/javascript-tutorial/en.javascript.info/commits",
//   )
//     .then(response => response.json())
//     .then(commits => commits)
//         console.log(data);

//         await data.forEach((element) => {
//            console.log(element.commits);
            
//         });
      
// }


// let url = 'https://api.cars-base.ru/marks?pageSize=5&fields=id%2Cname%2Ccyrillic_name&sort_by=name&token=test';
// let response = await fetch(url);

// let commits = await response.json(); // читаем ответ в формате JSON

// alert(commits[0].author.login);


async function getCars() {
    const cars = await fetch('https://api.cars-base.ru/marks?pageSize=5&fields=id%2Cname%2Ccyrillic_name&sort_by=name&token=test');
    .then(response => response.json())
    .then(commits => commits)
    console.log(cars);
    await data.forEach((element) => {
        console.log(element.commits);
        
    })
    
    
}

