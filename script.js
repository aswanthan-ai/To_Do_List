var a = document.getElementById("in");
var b = document.getElementById("list");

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

  c.innerHTML = `${a.value}
    <button class="d" onclick="del(event)">Delete</button>`;

  b.append(c);

  a.value = "";
}

function del(event) {
  event.target.parentElement.remove();
}
