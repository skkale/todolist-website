window.onload = () => {
    const tasks = document.querySelector('.tasks');
    const add_task_btn = document.querySelector('.added_tasks');
    const user_task = document.querySelector('.task');

    add_task_btn.addEventListener('click', addTask);
    let i = 1;

    const colors = ['alert-primary', 'alert-secondary', 'alert-success', 'alert-danger', 'alert-info', 'alert-warning', 'alert-dark'];

    function addTask() {
        let task_text = user_task.value;
        
        let node = document.createElement('div');
        node.classList.add('alert', `${generateClr()}`);
        let task_msg = document.createTextNode(`${i+". "+task_text}`);
        let btn = document.createElement('button');

        btn.classList.add('close');
        btn.setAttribute("type", "button")
        btn.setAttribute("data-dismiss", "alert");
        btn.innerHTML = '&times;';
        node.appendChild(task_msg);
        node.appendChild(btn);

        if (task_text == '') {
            alert('Тут не може бути пусто');
            return;
        }
        i++;
        tasks.appendChild(node);
    }

    function generateClr() {
        let random = Math.floor(Math.random() * colors.length);
        return colors[random];
    }
}
