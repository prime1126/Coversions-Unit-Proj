function compute()
{
    var clear = "";
    var principal = document.getElementById("principal").value;
    var rate = document.getElementById("rate").value;
    var years = document.getElementById("years").value;
    var intrest = principal * years * rate / 100;
    var amount = parseInt(principal) + parseFloat(intrest);
    var result = document.getElementById("result");
    var year = new Date().getFullYear() + parseInt(years);
    if (principal <= 0 ) 
    {
        alert("Enter a Positive Number");
        document.getElementById("principal").focus();
    }
    else
    {
        //by inputing "<mark>" into the result string it will highlight the specific value 
        result.innerHTML = "If you deposit $" + "<mark>" + principal + "</mark>" + ",\<br\> at an interest rate of " + "<mark>" + rate + "%" + "</mark>" + "\<br\> You will receive an amount of $" + "<mark>" + amount + "</mark>" + ",\<br\> in the year " + "<mark>" + year + "</mark>" + "\<br\>";

    }
}
    

    
function updateRate()
{
    var rateval = document.getElementById("rate").value;
    console.log("here");
    document.getElementById("rate_val").innerText = rateval;
}
        