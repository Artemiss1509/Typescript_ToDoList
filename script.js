var STORAGE_KEY = 'list';
document.addEventListener('DOMContentLoaded', function () {
    var todoForm = document.getElementById('toDoForm');
    if (todoForm) {
        todoForm.addEventListener('submit', handleFormSubmit);
    }
    renderExisting();
});
function handleFormSubmit(event) {
    event.preventDefault();
    var data = {
        id: Date.now().toString(),
        task: event.target.task.value,
        date: event.target.date.value
    };
    var existing = JSON.parse(localStorage.getItem("list") || "[]");
    existing.push(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    displayList(data);
    console.log("Updated list:", existing);
}
function displayList(data) {
    var ul = document.getElementById('list');
    var li = document.createElement('li');
    var btn = document.createElement('button');
    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-toggle';
    checkbox.setAttribute('data-id', data.id);
    li.innerText = "Do ".concat(data.task, " by ").concat(data.date);
    btn.innerText = "Delete";
    btn.addEventListener('click', function () { return deleteitem(data.id, li); });
    li.appendChild(checkbox);
    li.appendChild(btn);
    ul === null || ul === void 0 ? void 0 : ul.appendChild(li);
}
function deleteitem(id, li) {
    if (li && li.parentElement)
        li.parentElement.removeChild(li);
    var list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    var filtered = list.filter(function (item) { return item.id !== id; });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
function renderExisting() {
    var list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(list) || list.length === 0)
        return;
    list.forEach(function (item) { return displayList(item); });
}
