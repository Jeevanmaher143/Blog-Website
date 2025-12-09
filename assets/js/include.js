function includeHTML() {
    document.querySelectorAll("[include]").forEach(el => {
        const file = el.getAttribute("include");
        fetch(file)
            .then(res => res.text())
            .then(data => el.innerHTML = data);
    });
}

window.onload = includeHTML;
