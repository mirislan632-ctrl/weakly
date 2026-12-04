// const students = {
//   name: "Zahridin",
//   age: 67, 
//   group: "1-kurs"
// };

// 1
// const studentJson = JSON.stringify(student);
// console.log(studentJson);

// const studentFromJson = JSON.parse(studentJson);
// console.log(studentFromJson.name);

// 2
// async function getUser() {
//   const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
//   const user = await response.json();

//   console.log(user.name);
//   console.log(user.email);
// }

// 3
// async function getPost(id) {
//   const response = await fetch(https://jsonplaceholder.typicode.com/posts/${id});

//   if (response.status === 200) {
//     const post = await response.json();
//     console.log(post.title);
//   } else {
//     console.log("Ошибка");
//   }
// }

// 4
// async function getUsers() {
//   const response = await fetch("https://jsonplaceholder.typicode.com/users");
//   const users = await response.json();

//   users.forEach(user => console.log(user.name));
// }

// Задание 5
async function createPost() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: "Мой новый пост",
      body: "Текст моего нового поста",
      userId: 1
    })
  });

  const result = await response.json();
  console.log(result);
}

getUser();
getPost(1);
getPost(1000); 
getUsers();
createPost();
