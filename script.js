var a = document.getElementById("in");
var b = document.getElementById("list");

const savedTasks = localStorage.getItem("tasks");

if (savedTasks !== null) {
    b.textContent = "";

    const items = new DOMParser().parseFromString(
        savedTasks, "text/html"
    ).querySelectorAll("li");

    items.forEach((item) => {
        const li = document.createElement("li");
        li.append(document.createTextNode(item.firstChild.textContent));

        const btn = document.createElement("button");
        btn.className = "d";
        btn.textContent = "Delete";
        btn.onclick = del;

        li.append(btn);
        b.append(li);
    });
}

a.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    add();
  }
});

function add() {
    if (a.value.trim() === "") {
        return;
    }

    var c = document.createElement("li");
    c.append(document.createTextNode(a.value));

    const btn = document.createElement("button");
    btn.className = "d";
    btn.textContent = "Delete";
    btn.onclick = del;

    c.append(btn);
    b.append(c);

    localStorage.setItem("tasks", b.innerHTML);

    a.value = "";
}

function del(event) {
    event.target.parentElement.remove();

    localStorage.setItem("tasks", b.innerHTML);
}
