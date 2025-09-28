

//converts cel to fah
function convertCtoF()
{
    //To convert celsius to farenheit
    //(CEL * 9/5) + 32
    var c = document.getElementById("c").value;
    document.getElementById("f").value = (c * 9/5) + 32
}

//converts kg to lbs
function convertWeight()
{
    var kilos = document.getElementById("kg").value;
    document.getElementById("lbs").value = kilos*2.2

}
//converts miles to km
function convertDistance() 
{
    var kilm = document.getElementById("km").value;
    document.getElementById("mi").value = kilm*0.62137
}