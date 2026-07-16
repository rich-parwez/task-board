let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let draggedTask = null;

function openModal() {
    document.getElementById('taskModal').classList.add('active');
}

function closeModal() {
    document.getElementById('taskModal').classList.remove('active');
    document.getElementById('taskForm').reset();
}
document.getElementById('taskForm').addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById('taskTitle').value.trim();

    if (!title) {
        alert("blablabla");
        return;
    }
    const task = {
        id: Date.now(),
        title: title,
        desc: document.getElementById('taskDesc').value.trim(),
        priority: document.getElementById('taskPriority').value,
        status: document.getElementById('taskStatus').value,
    };
    tasks.push(task);
    saveTasks();
    renderTasks();
    closeModal();
});

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    ['todo', 'progress', 'done'].forEach(status => {

        const filteredTasks = tasks.filter(t => t.status === status)
        const list = document.getElementById(`${status}-list`);
        list.replaceChildren();
        document.querySelector(
            `[data-status="${status}"] .task-count`
        ).textContent = filteredTasks.length;
        filteredTasks.forEach(task => {
            const taskEl = document.createElement('div');
            taskEl.className = 'task';
            taskEl.draggable = true;
            taskEl.dataset.id = task.id;
            taskEl.innerHTML = `
                                <span class="task-priority priority-${task.priority}"></span>

                                <div class="task-title">${task.title}</div>
                                <div class="task-desc">${task.desc}</div>

                                <div class="task-footer">
                                    <div class="task-tag">
                                        <span class="task-tag">${task.priority}</span>
                                    </div>

                                    <button class="task-delete">🗑️</button>
                                </div>
`;
            const deleteBtn = taskEl.querySelector(".task-delete");

            if (deleteBtn) {
                deleteBtn.addEventListener("click", () => {
                    deleteTask(task.id);
                });
            }
            taskEl.addEventListener('dragstart', () => {
                draggedTask = task.id;
                taskEl.classList.add('dragging');
            });
            taskEl.addEventListener('dragend', () => {
                taskEl.classList.remove('dragging');
                draggedTask = null;
            });
            list.appendChild(taskEl);
        })
    })
}

document.querySelectorAll('.column').forEach(column => {

    column.addEventListener('dragover', (e) => {
        e.preventDefault();
        column.classList.add('column-drag-over');
    });

    column.addEventListener('dragleave', () => {
        column.classList.remove('column-drag-over');
    });

    column.addEventListener('drop', (e) => {
        e.preventDefault();

        column.classList.remove('column-drag-over');

        const newStatus = column.dataset.status;

        const task = tasks.find(t => t.id === draggedTask);

        if (task) {
            task.status = newStatus;
            saveTasks();
            renderTasks();
        }
    });
});

renderTasks();
document.getElementById('taskModal').addEventListener('click', (e) => {
    if (e.target.id === 'taskModal')
        closeModal();
})