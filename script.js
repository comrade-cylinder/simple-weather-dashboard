//get input element
const inputField =document.getElementById('input');

//listen for user ENTER or CLICK
 inputField.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        console.log('User typed:', inputField.value);
    }
 });