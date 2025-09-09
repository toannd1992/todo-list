const seach = document.querySelector(".input");
const button = document.querySelector(".button");

const todos = document.querySelector(".todos");

button.addEventListener("click", () => {
  if (seach.value) {
    const li = document.createElement("li");
    li.className = "li";
    li.innerHTML = `<span class="span">${seach.value}</span>
            <i class="icon fa-solid fa-trash"></i>`;
    todos.appendChild(li);

    li.addEventListener("click", () => {
      const tick = li.firstElementChild;
      console.log(tick);
      tick.classList.toggle("tick");
    });
    const icon = li.querySelector(".icon");
    console.log(icon);
    icon.addEventListener("click", function () {
      icon.parentElement.remove();
    });
  }
  seach.value = "";
});
