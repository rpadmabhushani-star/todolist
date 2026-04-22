function addTask() {
  const input = document.getElementById('todoInput');
  const taskText = input.value.trim();
  if (taskText === '') return;
  const li = document.createElement('li');
  li.innerHTML = `
    <input type="checkbox" class="task-check">
    <span>${taskText}</span>
    <button class="edit-button">Edit</button>
    <button onclick="this.parentElement.remove()">X</button>
  `;
  const checkbox = li.querySelector('.task-check');
  checkbox.addEventListener('change', () => {
    li.classList.toggle('completed', checkbox.checked);
  });

  document.getElementById('todoList').appendChild(li);
  input.value = '';
  const textSpan = li.querySelector('span');



  const editButton = li.querySelector('.edit-button');
  editButton.addEventListener('click', () => {
    if (li.classList.contains('editing')) {
      const editInput = li.querySelector('.edit-input');
      textSpan.textContent = editInput.value;
      editButton.textContent = 'Edit';
      li.classList.remove('editing');
    } else {
      const currentText = textSpan.textContent;
      textSpan.innerHTML = `<input type="text" class="edit-input" value="${currentText}">`;
      editButton.textContent = 'Save';
      li.classList.add('editing');
      li.querySelector('.edit-input').focus();
    }
  });
}