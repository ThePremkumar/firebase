import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";



const appSettings = {
    databaseURL: "https://playground-45166-default-rtdb.asia-southeast1.firebasedatabase.app/"
}

const app = initializeApp(appSettings);
const database = getDatabase(app);
const shoppingListInDB = ref(database, "shoppingList");


const inputFieldEl = document.getElementById("input-field");
const addButtonEl = document.getElementById("add-button");
const shoppingListEl = document.getElementById("shopping-list");


addButtonEl.addEventListener("click", function(){
    let inputValue = inputFieldEl.value; 

    push(shoppingListInDB, inputValue)

    clearInputFieldEl();

});



//fetch data from the firebase.
onValue(shoppingListInDB, function(snapshot) {

    if(snapshot.exists()) {

        let itemsArray = Object.entries(snapshot.val());
       
        // for (let i of itemsArray){
        //     console.log(i)
        // }
    
        //clear the data in browser before update.
        clearShoppingListEl();
    
        for(let i = 0; i<itemsArray.length; i++) {
    
            let currentItem = itemsArray[i];
    
            let currentItemID = currentItem[0];
            let currentItemValue = currentItem[1]
            
            appendIntemToShoppingListEl(currentItem);
        }
    } else {
        shoppingListEl.innerHTML = "No items here... yet"
    }

});

function clearShoppingListEl() {
    shoppingListEl.innerHTML = "";
}

function clearInputFieldEl() {
    inputFieldEl.value = '';
}
function appendIntemToShoppingListEl(item){
    let itemID = item[0]
    let itemValue = item[1]

    let newEl = document.createElement("li");


    newEl.textContent = itemValue;

    newEl.addEventListener("click", function() {
        console.log(itemID);
        let exactLocationOfItemInDB = ref(database, `shoppingList/${itemID}`);

        remove(exactLocationOfItemInDB);
    });

    shoppingListEl.append(newEl);
}
