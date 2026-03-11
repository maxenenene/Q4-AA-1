function validateForm () {
    let customer = document.forms["checkout-form"]["customer"].value;
    document.forms["checkout-form"]["customer"].value = student.trim();
    if (student.trim()===""){
        alert("Please enter a name");
        return false;
    }

    return true;
}
