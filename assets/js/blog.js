const blogList = document.getElementById("blogList");

const blogs = [
    { id: 1, title: "How to Learn JavaScript", desc: "JS basics explained" },
    { id: 2, title: "HTML & CSS Roadmap", desc: "Become a frontend dev" },
    { id: 3, title: "Why Blogging Matters", desc: "Grow your career" }
];

blogs.forEach(blog => {
    blogList.innerHTML += `
        <div class="blog-card" onclick="openBlog(${blog.id})">
            <h2>${blog.title}</h2>
            <p>${blog.desc}</p>
        </div>
    `;
});

function openBlog(id) {
    window.location.href = `blog-details.html?id=${id}`;
}
