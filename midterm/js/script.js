// NOTE: You may use the sample user in the data/user.json file to test your code before your hit the API. 
// Write your code below.

$(document).ready(function () {

    fetch("https://api.visibleplanets.dev/v3?latitude=12&longitude=-98.1")
        .then(response => response.json())
        .then(data => {
            console.log(data);
        });

});

    $(document).ready(function () {
    $("#dialog").dialog({
        autoOpen: false
    });

    fetch("data/user.json")
        .then(response => response.json())
        .then(results => 
           

    })
