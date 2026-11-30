'use strict';
/*
todo-control
header-input
todo-list
todo-completed

header-button
todo-container
#todo
#completed
todo-remove
todo-complete
*/
const todoControl = document.querySelector(".todo-control");
const headerInput = document.querySelector(".header-input");
const todoList = document.querySelector(".todo-list");
const todoCompleted = document.querySelector(".todo-completed");

let toDoData = [];

const saveStorage = function () {
    localStorage.setItem('todoData', JSON.stringify(toDoData));
    console.log(222);
};

const initStorage = function () {
    const savedData = localStorage.getItem('todoData');
    if (savedData !== null) {
        toDoData = JSON.parse(savedData);
    }
        console.log(333);
};

const render = function(){

    todoCompleted.innerHTML = '';
    todoList.innerHTML = '';

       saveStorage();
       initStorage();

    toDoData.forEach(function(item, index){

        const li = document.createElement('li');

        li.classList.add('todo-item');

        li.innerHTML = "<span class=\"text-todo\">"+ item.text + "</span>" +
				"<div class=\"todo-buttons\">" +
					"<button class=\"todo-remove\"></button>" +
					"<button class=\"todo-complete\"></button>"+
				"</div>";


                if (item.complit){

                todoCompleted.append(li);

                } else {

                todoList.append(li);

                }

                li.querySelector('.todo-complete').addEventListener('click', function(){

                    item.complit = !item.complit;

                    render();

                })

                li.querySelector('.todo-remove').addEventListener('click', function(){

                    toDoData.splice(index, 1);

                    render();

                })


    })
}

todoControl.addEventListener('submit', function(event){

    event.preventDefault ();

    if (headerInput.value.trim() === '') {
        
        return;
    }
    
    const newToDoData = {
        text : headerInput.value ,
        complit : false
    }

    toDoData.push(newToDoData);

    render();

    headerInput.value = '';  
    

});

    initStorage();

    render();
