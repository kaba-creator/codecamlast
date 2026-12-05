const budgetForm = document.getElementById('buget-form');
const income = document.getElementById('income');
const rentAmount = document.getElementById('rent-amount');
const entryDropdown = document.getElementById('entry-dropdown');
const entryButton = document.getElementById('add-entry');
const calculateEntry = document.getElementById('calculate-entry');
const clearForm = document.getElementById('clear');
const outPut = document.getElementById('output');
let isError = false;

function clearInputString(input) {
    const reg = /[+-\s]/g;
    return input.replace(reg, "");
}

console.log(clearInputString('ba++nana'))

function isInvalideInput(input) {
    const reg = /\d+e\d+/i;
    return input.match(reg);
}
console.log(isInvalideInput('82'));


function addEntry() {
    const category = entryDropdown.value;
    const inputContainer = document.querySelector(`#${category } .input-container`);
    const entryNumber = inputContainer.querySelectorAll('input[type="text"]').length + 1;
 

    

    const HTMLString = 
    `
    <label for="${category}-${entryNumber}">Expense ${entryNumber} Name</label>
    <input type="text" placeholder="Name" id="${category}-${entryNumber}">

    <label for="${category}-${entryNumber}">Expense ${entryNumber} Amount</label>
    <input type="number" min='1' placeholder="eg. 200" id="${category}-${entryNumber}">
    
    `

    inputContainer.insertAdjacentHTML('beforeend', HTMLString);
}


function calculateBudget(e) {
    e.preventDefault();

    const foodInput= document.querySelectorAll('#food input[type="number"]');
    const utilityInput = document.querySelectorAll('#utilities input[type="number"]');
    const entertainmentInput = document.querySelectorAll('#entertainment input[type="number"]');
    console.log(foodInput)
    const food = getTotalFRomInput(foodInput);
    const utility = getTotalFRomInput(utilityInput);
    const entertainment = getTotalFRomInput(entertainmentInput);
    const rent = getTotalFRomInput([rentAmount]);
    const incomeInput = getTotalFRomInput([income]);

    if(isError){
        return;
    }
    
    const expense = food + utility + entertainment + rent;
    const netRemaining = incomeInput - expense;
   

    let textStatus = "";
    let textClass = "";

    if(netRemaining < 0){
        textStatus = `Over Budget By $${netRemaining}`;
        textClass = 'deficit';
    }else{
        textStatus = `$${netRemaining} remaining`;
        textClass = 'surplus';
    }
   
    outPut.innerHTML = `
    <span class='${textClass}'>${textStatus}<span>
    <hr>
    <p style="color:white">$${incomeInput} total income</p>
    <p style="color:white">$${expense} total expense</p>
    `

    outPut.classList.remove('hide');

}

function getTotalFRomInput(list) {
    let total = 0;

    for(let item of list){
        let currentVal = clearInputString(item.value);
        let invalidInputMatch = isInvalideInput(currentVal);

        if(invalidInputMatch){
            alert(`Invalid Input ${invalidInputMatch}`);
            isError = true;
            return null;
        }

        total += Number(currentVal);
    }

    return total;

}


function clearInputForm(params) {
    const inputContainer = document.querySelectorAll('.input-container');
    console.log(inputContainer)
    for(let container of inputContainer){
        container.innerHTML = "";
    }

    income.value = "";
    rentAmount.value = "";
    outPut.innerHTML = ""
}



 entryButton.addEventListener('click', addEntry);
 calculateEntry.addEventListener('click' , calculateBudget);
 clearForm.addEventListener('click', clearInputForm)

