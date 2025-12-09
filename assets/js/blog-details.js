const params = new URLSearchParams(window.location.search);
const blogId = params.get("id");

const blogDetails = document.getElementById("blogDetails");

blogDetails.innerHTML = `
    <h1>Blog Title #${blogId}</h1>
    <p>This is the detailed content for blog #${blogId}.</p>
`;
