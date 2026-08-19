let orderCounter = 0;

//Заімплементував змінні, які будуть запам'ятовувати нинішній стан сортування, для реалізації зміни напрямку сортування.
//Implemented variables that save the current state of sorting to make the sorting's direction change.
let isOrderAscending = true;
let isNameAscending = true;
let isValueAscending = true;

function addPair() {
    const inputElement = document.getElementById("pairInput");
    const errorElement = document.getElementById("errorMsg");
    const selectList = document.getElementById("pairList");

    const text = inputElement.value;
    errorElement.innerHTML = "";

    const equalIndex = text.indexOf("=");

    if (equalIndex === -1) {
        errorElement.innerHTML = "Error: Sign '=' is required";
        return;
    }

    const lastEqualIndex = text.lastIndexOf("=");
    if (equalIndex !== lastEqualIndex) {
        errorElement.innerHTML = "Error: Too many '=' signs";
        return;
    }

    const name = text.slice(0, equalIndex).trim();
    const value = text.slice(equalIndex + 1).trim();

    const checkRegex = /^[a-zA-Z0-9]+$/;

    if (name === "" || value === "") {
        errorElement.innerHTML = "Name and Value is required";
    } else if (!checkRegex.test(name) || !checkRegex.test(value)) {
        errorElement.innerHTML = "You can only use Letters and Numbers";
    } else {
        const newOption = document.createElement("option");
        newOption.text = name + "=" + value;
        newOption.value = name + "=" + value;

        //Записування порядку додавання значень 'Name\Value', зі збільшуванням кожного наступного значення на 1 для подальшого сортування.
        //Implementing order of added values 'Name\Value' pairs, increasing every following value by 1 for further sorting.
        newOption.setAttribute("data-order", orderCounter.toString());
        orderCounter++;

        selectList.add(newOption);
        inputElement.value = "";
    }
}

//Я зробив нову функцію - сортування значень за порядком додання.
//I made a new function - sorting values by order of adding.
function sortByOrder() {
    const list = document.getElementById("pairList");
    const options = [];

    for (let i = 0; i < list.options.length; i++) {
        options.push(list.options[i]);
    }

    options.sort(function(a, b) {
        const orderA = parseInt(a.getAttribute("data-order"));
        const orderB = parseInt(b.getAttribute("data-order"));

        if (orderA < orderB) {
            return isOrderAscending ? -1 : 1;
        }
        if (orderA > orderB) {
            return isOrderAscending ? 1 : -1;
        }
        return 0;
    });

    list.innerHTML = "";
    isOrderAscending = !isOrderAscending;
    
    for (let j = 0; j < options.length; j++) {
        list.add(options[j]);
    }
}

function sortByName() {
    const list = document.getElementById("pairList");
    const options = [];
    
    for (let i = 0; i < list.options.length; i++) {
        options.push(list.options[i]);
    }

    options.sort(function(a, b) {
        const indexA = a.text.indexOf("=");
        const indexB = b.text.indexOf("=");

        const nameA = a.text.slice(0, indexA).toLowerCase();
        const nameB = b.text.slice(0, indexB).toLowerCase();

        if (nameA < nameB) {
            return isNameAscending ? -1 : 1;
        }
        if (nameA > nameB) {
            return isNameAscending ? 1 : -1;
        }
        return 0;
    });

    list.innerHTML = "";
    isNameAscending = !isNameAscending;
    
    for (let j = 0; j < options.length; j++) {
        list.add(options[j]);
    }
}

function sortByValue() {
    const list = document.getElementById("pairList");
    const options = [];

    for (let i = 0; i < list.options.length; i++) {
        options.push(list.options[i]);
    }

    options.sort(function(a, b) {
        const indexA = a.text.indexOf("=");
        const indexB = b.text.indexOf("=");

        const valA = a.text.slice(indexA + 1).toLowerCase();
        const valB = b.text.slice(indexB + 1).toLowerCase();

        if (valA < valB) {
            return isValueAscending ? -1 : 1;
        }
        if (valA > valB) {
            return isValueAscending ? 1 : -1;
        }
        return 0;
    });

    isValueAscending = !isValueAscending;
    list.innerHTML = "";
    
    for (let j = 0; j < options.length; j++) {
        list.add(options[j]);
    }
}

function deleteSelected() {
    const list = document.getElementById("pairList");

    for (let i = list.options.length - 1; i >= 0; i--) {
        if (list.options[i].selected) {
            list.options[i].remove();
        }
    }
}

//Я зробив додавання значень 'Name\Value' через натискання клавіші Enter.
//I made adding values 'Name\Value' pairs by pressing Enter button.
document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addPair();
    }
});