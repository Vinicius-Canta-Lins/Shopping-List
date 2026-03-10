'use strict';
/*
	WEB 230 Spring 2020
	Assignment 6b
	{Vinicius Lins 0766904 - 007}
*/


  const list = document.querySelectorAll('li');
const theList = document.querySelector('ul')


for(let lists of list){

lists.addEventListener('click',function(event){
    
    
    
    const car = event.target.tagName;
    
    const take = event.target.textContent;
    
   
    
    if (event.target.nodeName == 'LI') {
    event.target.classList.add('completed');
  }
    if(event.target.nodeName == 'SPAN'){
    
        lists.classList.remove("completed");;
       
    }
    console.log(name);
});
}

const addNew = document.getElementById('add-item');
const aNew = document.getElementById('new-item-text');

const newItem = function(event){
   
   let tex = document.getElementById("new-item-text").value;
 
const li = document.createElement('li');
  li.innerHTML = `<li class='todo-item'>${tex}   
    <span class='remove'></span>
  </li>`;
  
     theList.appendChild(li);
   
}

addNew.addEventListener('click', function(event){
    console.log("+ was pressed");
});
addNew.addEventListener('click', newItem);


aNew.addEventListener("keydown", function(event){
    if(event.keyCode == 13){
    console.log("Enter was pressed");
    }
});
aNew.addEventListener('keydown', function(event){
    if(event.keyCode == 13){
        newItem();
    }
});




