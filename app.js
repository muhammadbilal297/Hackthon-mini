document.addEventListener("DOMContentLoaded", ()=>{

  const loggedInName = localStorage.getItem("loggedInName");
  if(!loggedInName) return window.location.href = "login.html";

  const userNameEl = document.getElementById("userName");
  const postsContainer = document.getElementById("feed");
  const postBtn = document.getElementById("postBtn");
  const postText = document.getElementById("postText");
  const postImage = document.getElementById("postImage");
  const searchInput = document.getElementById("searchPost");
  const sortSelect = document.getElementById("sortSelect");
  const logoutBtn = document.getElementById("logoutBtn");

  userNameEl.innerText = loggedInName;

  let posts = JSON.parse(localStorage.getItem("posts")) || [];

  // LOGOUT
  logoutBtn.addEventListener("click", ()=>{
    localStorage.removeItem("loggedInName");
    window.location.href = "login.html";
  });

  // CREATE POST
  postBtn.addEventListener("click", ()=>{
    if(!postText.value.trim()) return alert("Write something!");
    posts.unshift({
      text: postText.value.trim(),
      image: postImage.value.trim(),
      likes: 0,
      time: new Date().toISOString()
    });
    localStorage.setItem("posts", JSON.stringify(posts));
    postText.value = "";
    postImage.value = "";
    renderPosts(posts);
  });

  // SEARCH
  searchInput.addEventListener("input", ()=>{
    const query = searchInput.value.toLowerCase();
    const filtered = posts.filter(p => p.text.toLowerCase().includes(query));
    renderPosts(filtered);
  });

  // SORT
  sortSelect.addEventListener("change", ()=>{
    const value = sortSelect.value;
    if(value === "latest") posts.sort((a,b)=> new Date(b.time)-new Date(a.time));
    else if(value === "oldest") posts.sort((a,b)=> new Date(a.time)-new Date(b.time));
    else if(value === "mostLiked") posts.sort((a,b)=> b.likes-a.likes);
    renderPosts(posts);
  });

  // RENDER POSTS
  function renderPosts(list){
    postsContainer.innerHTML = "";
    list.forEach((p, idx)=>{
      const div = document.createElement("div");
      div.className = "post bg-white p-4 rounded-2xl shadow-md";
      div.innerHTML = `
        <p class="mb-2">${p.text}</p>
        ${p.image ? `<img src="${p.image}" class="rounded-lg mb-2 max-h-80 w-full object-cover">` : ""}
        <div class="flex justify-between items-center">
          <button class="like text-blue-600 font-bold cursor-pointer">❤️ ${p.likes}</button>
          <button class="delete text-red-500 font-bold cursor-pointer">🗑️</button>
        </div>
        <p class="text-gray-400 text-sm mt-1">${new Date(p.time).toLocaleString()}</p>
      `;

      // Like button
      div.querySelector(".like").addEventListener("click", ()=>{
        p.likes += 1;  // har click +1
        localStorage.setItem("posts", JSON.stringify(posts));
        renderPosts(posts);
      });

      // Delete button
      div.querySelector(".delete").addEventListener("click", ()=>{
        if(confirm("Are you sure you want to delete this post?")){
          posts.splice(idx,1);
          localStorage.setItem("posts", JSON.stringify(posts));
          renderPosts(posts);
        }
      });

      postsContainer.appendChild(div);
    });
  }

  renderPosts(posts);
});
