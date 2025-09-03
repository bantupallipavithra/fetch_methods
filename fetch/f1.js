//---------------GET------------------
fetch("http://localhost:3000/users")
  .then(res => res.json())
  .then(data => console.log("GET:", data))
  .catch(err => console.log("Error:", err));



  //---------POST--------
//   fetch("http://localhost:3000/posts", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify({
//     title: "New Post",
//     body: "This is my new post",
//     userId: 1
//   })
// })
//   .then(res => res.json())
//   .then(data => console.log("POST:", data))
//   .catch(err => console.log("Error:", err));

//----------------PUT----------------
// fetch("http://localhost:3000/posts/1", {
//   method: "PUT",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({
//     id: 1,
//     title: "Updated Post",
//     body: "This post is fully updated",
//     userId: 1
//   })
// })
//   .then(res => res.json())
//   .then(data => console.log("PUT:", data))
//   .catch(err => console.log("Error:", err));


//-------------PATCH-------------
//   fetch("http://localhost:3000/posts/1", {
//   method: "PATCH",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({
//     body: "I updated this post instead of adding new ones!"
//   })
// })
//   .then(res => res.json())
//   .then(data => console.log("PATCH:", data))
//   .catch(err => console.log("Error:", err));


//--------------DELETE----------
//   fetch("http://localhost:3000/posts/1", {
//   method: "DELETE"
// })
//   .then(() => console.log("DELETE: Post deleted"))
//   .catch(err => console.log("Error:", err));