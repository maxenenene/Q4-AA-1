const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData(){
    let customer = PARAMS.get("customer");
    document.getElementById("greetings").innerText = `Hello, ${customer}!`;

    let groceryPrice = PARAMS.get("groceryPrice");
    document.getElementById("groceryPrice").innerText = `Your total is ${groceryPrice}`;

    let groceryChange = PARAMS.get("groceryChange");
    document.getElementById("groceryChange").innerText = `Your change is ${groceryChange}`;


}
