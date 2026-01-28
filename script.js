
// cache DOM elements
const itemInput = document.getElementById("itemInput");
const addButton = document.getElementById("addButton");
const shoppingList = document.getElementById("shoppingList")

//add item to the list
addButton.addEventListener("click", function () {
    const itemText = itemInput.value;

// prevent empty items
if (itemText === "") return;

//create list item
const li = document.createElement("li")
li. textContent = itemText

// create edit button
const editButton = document.createElement("button");
editButton.textContent = "Edit";

// create remove button
const removeButton = document.createElement("button");
removeButton.textContent = "Remove";

//edit an item and save it with an if else
editButton.addEventListener("click", () => {
  if (editButton.textContent === "Edit") {
    const currentText = li.firstChild.textContent;

    const input = document.createElement("input");
    input.type = "text";
    input.value = currentText;

    li.innerHTML = "";
    li.appendChild(input);
    li.appendChild(editButton);
    li.appendChild(removeButton);

    editButton.textContent = "Save";
  } else {
    const input = li.querySelector("input");
    const newText = input.value;

    li.innerHTML = newText + " ";
    li.appendChild(editButton);
    li.appendChild(removeButton);

    editButton.textContent = "Edit";
  }
});

/*
// original attempt where the save function didnt work after editing

editButton.addEventListener ("click", function () {
    const input = document.createElement("input");
    input.type ="text";
    input.value = li.firstChild.textContent;

    li.firstChild.replaceWith(input);
    editButton.textContent = "Save";

    editButton.onClick = function () {
        const newText = input.value;
        li.firstchild.replaceWith(document.createTextNode(newText));
        editButton.textContent = "Edit";
    };
});
*/

// Remove item
removeButton.addEventListener("click", function() {
    shoppingList.removeChild(li);
});

//add buttons to list item
li.appendChild(editButton);
li.appendChild(removeButton);

//add list item to list
shoppingList.appendChild(li)

//clear input
itemInput.value = "";

});

