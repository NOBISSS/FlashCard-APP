//DOM ELEMENTS
const container=document.querySelector(".container");
const addQuestionModal=document.getElementById("add-card-modal");
const saveBtn=document.getElementById("save-btn");
const question=document.getElementById("question");
const answer=document.getElementById("answer");
const errorMessage=document.getElementById("error");
const addQuestion=document.getElementById("add-card");
const closeBtn=document.getElementById("close-btn");

//Variables
let editBool=false;
let originalId=null;
let flashcards=JSON.parse(localStorage.getItem('flashcards')) || [];

addQuestion.addEventListener("click",()=>{
    //showing the add question modal and hiding the container
    container.classList.add('hide');
    question.value="";
    answer.value="";
    addQuestionModal.classList.remove('hide');
});

closeBtn.addEventListener('click',()=>{
    //show the container and hide the modal
    container.classList.remove('hide');
    addQuestionModal.classList.add('hide');
    if(editBool){
        editBool=false;
    }
});

saveBtn.addEventListener('click',()=>{
    //save the flashcard
    let tempQuestion=question.value.trim();
    let tempAnswer=answer.value.trim();
    
    if(!tempQuestion || !tempAnswer){
        //error message
        errorMessage.classList.remove('hide');
    }else{
        if(editBool){
            //if editing an existing flashcard,remove the original flashcard from the array
            flashcards=flashcards.filter(flashcard => flashcard.id !== originalId);
        }
        let id=Date.now();
        //add the new flashcard to the array 
        flashcards.push({id,tempQuestion,tempAnswer});
        //save the flashcards array to the localstorage
        localStorage.setItem('flashcards',JSON.stringify(flashcards));
        container.classList.remove('hide');
        errorMessage.classList.remove('hide');
        viewList();
        question.value="";
        answer.value="";
        editBool=false;
        addQuestionModal.classList.add('hide');
    }
});

//function to display the flashcards list
function viewList(){
    const cardsList=document.querySelector('.cards-list');
    cardsList.innerHTML='';
    flashcards=JSON.parse(localStorage.getItem('flashcards')) || [];
    flashcards.forEach(flashcard=>{
    const div=document.createElement("div");
    div.classList.add('card');
    div.innerHTML=`
       
                <p class="que-div">${flashcard.tempQuestion}</p>
                <p class="ans-div">${flashcard.tempAnswer}</p>
                <button class="show-hide-btn">Show/hide</button>
                <div class="btns-con">
                    <button class="edit">
<i class="fa-solid fa-pen-to-square"></i></button>
<button class="delete"><i class="fa-solid fa-trash"></i></button>
                </div>
             
    `;

        div.setAttribute('data-id',flashcard.id);
        const displayAns=div.querySelector(".ans-div");
        const showHideBtn=div.querySelector(".show-hide-btn");
        const editBtn=div.querySelector('.edit')
        const deleteBtn=div.querySelector('.delete');

        showHideBtn.addEventListener('click',()=>{
            //Toggle the visibility of the answer
            displayAns.classList.toggle('hide');
        });


        editBtn.addEventListener('click',()=>{
            //Enable editing mode and show the add question card
            editBool=true;
            modifyElement(editBtn,true);
            addQuestionModal.classList.remove('hide');
        });

        deleteBtn.addEventListener('click',()=>{
            //delete the flashcard
            modifyElement(deleteBtn);
        });

        cardsList.appendChild(div);
    });
};

//Function to modify a flashcard
const modifyElement=(element,edit=false)=>{
    const parentDiv=element.parentElement.parentElement;
    const id=Number(parentDiv.getAttribute('data-id'));
    const parentQuestion=parentDiv.querySelector('.que-div').innerText;
    if(edit){
        const parentAnswer=parentDiv.querySelector('.ans-div').innerText;
        answer.value=parentAnswer;
        question.value=parentQuestion;
        originalId=id;
        disableBtns(true);
    }else{
        //remove the flashcard from the array
        flashcards=flashcards.filter(flashcard=>flashcard.id!==id);
        localStorage.setItem('flashcards',JSON.stringify(flashcards));
    }

    parentDiv.remove();
};

//function to disable edit button

const disableBtns=(value)=>{
    const editButtons=document.getElementsByClassName('edit');
    Array.from(editButtons).forEach((element)=>{
        element.disabled=value;
    });
};

//event listener to display the flashcards list when the DOM is loaded
document.addEventListener('DOMContentLoaded',viewList());