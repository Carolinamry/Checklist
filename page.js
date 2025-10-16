const checkboxes = document.querySelectorAll("input[type='checkbox']");

checkboxes.forEach((box) => {
box.addEventListener("change", () => {
const label = box.nextElementSibling; // pega o <label> da tarefa

if (box.checked) {
// Cria um span com o ícone de check
const check = document.createElement("span");
check.textContent = " ✅";
check.classList.add("check-animado");
label.appendChild(check);
} else {
// Remove o check se desmarcar
const check = label.querySelector(".check-animado");
if (check) {
check.remove();
}
}
});
});
