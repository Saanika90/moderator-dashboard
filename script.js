const userList = document.getElementById("userList");
const postList = document.getElementById("postList");

fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(users => {
    users.forEach(user => {
      const li = document.createElement("li");
      li.textContent = user.name;
      li.onclick = () => loadPosts(user.id, user.name);
      userList.appendChild(li);
    });
  });

function loadPosts(userId, userName) {
  postList.innerHTML = `<h3>Posts by ${userName}</h3>`;
  fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
    .then(res => res.json())
    .then(posts => {
      posts.forEach(post => {
        const div = document.createElement("div");
        div.className = "post";
        div.innerHTML = `<h4>${post.title}</h4><p>${post.body}</p>`;
        postList.appendChild(div);
      });
    });
}
