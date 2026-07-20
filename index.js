'use strict';

document.addEventListener('DOMContentLoaded', ()=>{

    const taskForm = document.forms['taskForm'];
    const tasksDiv = document.getElementById('tasks');
    const themeBtn = document.getElementById('themeBtn');

    const formData = JSON.parse(localStorage.getItem('formData')) || {};
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    taskForm.title.value = formData.title || '';
    taskForm.description.value = formData.description || '';
    taskForm.deadline.value = formData.deadline || '';

    if(localStorage.getItem('theme') == 'dark'){
        document.body.classList.add('dark');
        themeBtn.textContent = 'Light';
        themeBtn.style.color = "White";

    }
    else{
        themeBtn.style.color = "black";
    }

    const saveForm = ()=>{

        localStorage.setItem('formData', JSON.stringify({

            title:taskForm.title.value,
            description:taskForm.description.value,
            deadline:taskForm.deadline.value

        }));

    };


    taskForm.addEventListener('input', saveForm);

    const demonstrate = ()=>{

        tasksDiv.innerHTML='';

        tasks.forEach((task,index)=>{
            tasksDiv.innerHTML += `
            <div class="task">
                <h2>${task.title}</h2>
                <p>${task.description}</p>
                <p><b>Deadline:</b> ${task.deadline}</p>
                <p><b>Created:</b> ${task.created}</p>
                <button onclick="deleteTask(${index})">
                    Remove
                </button>
            </div>
            `;
        });
    };

    window.deleteTask = (index)=>{
        tasks.splice(index,1);
        localStorage.setItem('tasks',JSON.stringify(tasks));
        demonstrate();
    };

    taskForm.addEventListener('submit',(e)=>{

        e.preventDefault();

        tasks.push({

            title:taskForm.title.value,
            description:taskForm.description.value,
            deadline:taskForm.deadline.value,
            created:new Date().toLocaleDateString()

        });

        localStorage.setItem('tasks',JSON.stringify(tasks));
        taskForm.reset();
        localStorage.removeItem('formData');

        demonstrate();

    });

    themeBtn.addEventListener('click',()=>{
        document.body.classList.toggle('dark');
        const dark=document.body.classList.contains('dark');
        themeBtn.textContent = dark ? 'Light' : 'Dark';
        themeBtn.style.color = dark ? "white" : "black";
        localStorage.setItem('theme',dark?'dark':'light');

    });
    demonstrate();
});