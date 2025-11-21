const STORAGE_KEY:string = 'list';
document.addEventListener('DOMContentLoaded', ()=>{
    const todoForm = document.getElementById('toDoForm');

    if(todoForm){
        todoForm.addEventListener('submit', handleFormSubmit)
    }
    renderExisting();
})

function handleFormSubmit(event:any){
    event.preventDefault();
    type obj = {id:string,task:string, date:string}
    const data:obj = {
        id: Date.now().toString(),
        task: event.target.task.value,
        date: event.target.date.value
    }
    const existing = JSON.parse(localStorage.getItem("list") || "[]");
    existing.push(data);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    displayList(data)

    console.log("Updated list:", existing);
}

function displayList(data:any){
    const ul = document.getElementById('list');
    const li = document.createElement('li');
    const btn = document.createElement('button')
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-toggle';
    checkbox.setAttribute('data-id', data.id);
    li.innerText = `Do ${data.task} by ${data.date}`

    
    btn.innerText = `Delete`
    btn.addEventListener('click',() => deleteitem(data.id, li))
    li.appendChild(checkbox)
    li.appendChild(btn)
    ul?.appendChild(li)
}

function deleteitem(id:string,li:HTMLElement){
    if (li && li.parentElement) li.parentElement.removeChild(li);
    
    const list:any = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const filtered = list.filter(item=> item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    
}
function renderExisting() {
    const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(list) || list.length === 0) return;
    list.forEach(item => displayList(item));
}
