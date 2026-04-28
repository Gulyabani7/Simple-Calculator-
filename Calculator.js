const display = document.getElementById("IGuessBro");
const MoreButton = document.getElementById("MoreButton");

function AddToTheDisplay(input) {
    display.value += input;
}

function CalculateDisplay() {
    
    try{
        display.value = eval(display.value)
    }
    catch{
        display.value = "Error"
    }
    if (display.value === "undefined") {
        display.value = "Error"
    }
    else if (display.value === "function Error() { [native code] }") {
        display.value = "Error"
    }
}

function ClearDisplay () {
    display.value = "";
}

function BackDisplay () {
    display.value = display.value.slice(0,display.value.length -1)
}

function Exponent () {
    const DoesMatch = display.value.match(/√\s*([0-9]*\.?[0-9]+)/)
    let end;
    if (DoesMatch) {
        end = DoesMatch[1];
    }
    else {
        end = null;
    }
    console.log(Math.sqrt(end))
    display.value.replace("√" + end,Math.sqrt(end))
    console.log(end)
}

function MyExponent () {
    const start = display.value.indexOf("√");
    const SearchAfterExponent = display.value.slice(start + 1,display.value.length);
    console.log(SearchAfterExponent)
    const end = SearchAfterExponent.slice(0,SearchAfterExponent.indexOf("+"));
    console.log(end)
    const Final = 2;
}

document.getElementById("MoreButton").onclick = function ()  {
    document.getElementById("MoreAboutMe").setAttribute("style","display:flex")
    document.getElementById("overlay").setAttribute("style","display:block;")
};

document.getElementById("CloseMoreAboutMe").onclick = function () {
    document.getElementById("MoreAboutMe").setAttribute("style","display:none")
    document.getElementById("overlay").setAttribute("style","display:none;")
};

document.getElementById("overlay").onclick = function () {
    document.getElementById("MoreAboutMe").setAttribute("style","display:none")
    document.getElementById("overlay").setAttribute("style","display:none;")
};
