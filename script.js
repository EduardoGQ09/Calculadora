const regex = /^[+-]?\d+(?:\.\d+)?(?:[+\-/*]\d+(?:\.\d+)?)+$/;
const regex_2 = /^[+-]?\d+(?:\.\d+)?(?:[/*\-+]\d+(?:\.\d+)?)$/;
const regex_3 = /(?:[+-/*.])$/

let datoEntrada = document.getElementById("textbox");
let tecladoActivo = true;
let seRealizoCalculo = true;
let resultado = "";
document.addEventListener("keydown", function (event) {

    switch (event.key) {
        case "0":
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9":
            if (tecladoActivo) {
                if (seRealizoCalculo) {
                    datoEntrada.value = event.key;
                    seRealizoCalculo = false;
                }
                else {
                    datoEntrada.value = datoEntrada.value + event.key;
                }
            }
            break;
        case ".":
            if (tecladoActivo) {
                if (regex_3.test(datoEntrada.value)) {
                    datoEntrada.value = datoEntrada.value.substring(0, datoEntrada.value.length - 1) + event.key;
                }
                else {
                    datoEntrada.value = datoEntrada.value + event.key;
                    seRealizoCalculo = false;
                }
            }
            break;
        case "+":
        case "-":
        case "/":
        case "*":
            if (tecladoActivo) {
                if (regex_3.test(datoEntrada.value)) {
                    datoEntrada.value = datoEntrada.value.substring(0, datoEntrada.value.length - 1) + event.key;
                }
                else {
                    if (regex_2.test(datoEntrada.value)) {
                        datoEntrada.value = eval(datoEntrada.value) + event.key;
                    }
                    else {
                        datoEntrada.value = datoEntrada.value + event.key;
                        seRealizoCalculo = false;
                    }
                }
            }
            break;
        case "Enter":
            if (!regex.test(datoEntrada.value)) {
                alert("El formato de operación no es valido");
            }
            else {
                datoEntrada.value = eval(datoEntrada.value);
                seRealizoCalculo = true;
            }
            break;
        case "Backspace":
            if (tecladoActivo) {
                datoEntrada.value = datoEntrada.value.substring(0, datoEntrada.value.length - 1);
            }
            break;
        default:
            break;
    }
});

document.getElementById("calculator-button_C").addEventListener("click", function () {
    datoEntrada.value = datoEntrada.value.substring(0, datoEntrada.value.length - 1);
    tecladoActivo = true;
});

document.getElementById("calculator-button_AC").addEventListener("click", function () {
    datoEntrada.value = "";
    tecladoActivo = true;

});

document.getElementById("calculator-button_1").addEventListener("click", function () {

    tecladoActivo = true;

    if (seRealizoCalculo) {
        datoEntrada.value = "1";
        seRealizoCalculo = false;
    }
    else {
        datoEntrada.value = datoEntrada.value + "1";
    }
});

document.getElementById("calculator-button_2").addEventListener("click", function () {
    tecladoActivo = true;

    if (seRealizoCalculo) {
        datoEntrada.value = "2";
        seRealizoCalculo = false;
    }
    else {
        datoEntrada.value = datoEntrada.value + "2";
    }
});

document.getElementById("calculator-button_3").addEventListener("click", function () {
    tecladoActivo = true;

    if (seRealizoCalculo) {
        datoEntrada.value = "3";
        seRealizoCalculo = false;
    }
    else {
        datoEntrada.value = datoEntrada.value + "3";
    }
});

document.getElementById("calculator-button_4").addEventListener("click", function () {
    tecladoActivo = true;

    if (seRealizoCalculo) {
        datoEntrada.value = "4";
        seRealizoCalculo = false;
    }
    else {
        datoEntrada.value = datoEntrada.value + "4";
    }
});

document.getElementById("calculator-button_5").addEventListener("click", function () {
    tecladoActivo = true;

    if (seRealizoCalculo) {
        datoEntrada.value = "5";
        seRealizoCalculo = false;
    }
    else {
        datoEntrada.value = datoEntrada.value + "5";
    }
});

document.getElementById("calculator-button_6").addEventListener("click", function () {
    tecladoActivo = true;

    if (seRealizoCalculo) {
        datoEntrada.value = "6";
        seRealizoCalculo = false;
    }
    else {
        datoEntrada.value = datoEntrada.value + "6";
    }
});

document.getElementById("calculator-button_7").addEventListener("click", function () {
    tecladoActivo = true;

    if (seRealizoCalculo) {
        datoEntrada.value = "7";
        seRealizoCalculo = false;
    }
    else {
        datoEntrada.value = datoEntrada.value + "7";
    }
});

document.getElementById("calculator-button_8").addEventListener("click", function () {
    tecladoActivo = true;

    if (seRealizoCalculo) {
        datoEntrada.value = "8";
        seRealizoCalculo = false;
    }
    else {
        datoEntrada.value = datoEntrada.value + "8";
    }
});

document.getElementById("calculator-button_9").addEventListener("click", function () {
    tecladoActivo = true;

    if (seRealizoCalculo) {
        datoEntrada.value = "9";
        seRealizoCalculo = false;
    }
    else {
        datoEntrada.value = datoEntrada.value + "9";
    }
});

document.getElementById("calculator-button_0").addEventListener("click", function () {
    tecladoActivo = true;

    if (seRealizoCalculo) {
        datoEntrada.value = "0";
        seRealizoCalculo = false;
    }
    else {
        datoEntrada.value = datoEntrada.value + "0";
    }
});

document.getElementById("calculator-button_x").addEventListener("click", function () {
    tecladoActivo = true;
    if (regex_3.test(datoEntrada.value)) {
        datoEntrada.value = datoEntrada.value.substring(0, datoEntrada.value.length - 1) + "*";
    }
    else {
        if (regex_2.test(datoEntrada.value)) {
            datoEntrada.value = eval(datoEntrada.value) + "*";

        }
        else {
            datoEntrada.value = datoEntrada.value + "*";
            seRealizoCalculo = false;

        }
    }
});

document.getElementById("calculator-button_/").addEventListener("click", function () {
    tecladoActivo = true;
    if (regex_3.test(datoEntrada.value)) {
        datoEntrada.value = datoEntrada.value.substring(0, datoEntrada.value.length - 1) + "/";
    }
    else {
        if (regex_2.test(datoEntrada.value)) {
            datoEntrada.value = eval(datoEntrada.value) + "/";

        }
        else {
            datoEntrada.value = datoEntrada.value + "/";
            seRealizoCalculo = false;

        }
    }
});

document.getElementById("calculator-button_.").addEventListener("click", function () {
    tecladoActivo = true;
    if (regex_3.test(datoEntrada.value)) {
        datoEntrada.value = datoEntrada.value.substring(0, datoEntrada.value.length - 1) + ".";
    }
    else {
        datoEntrada.value = datoEntrada.value + ".";
        seRealizoCalculo = false;
    }
});

document.getElementById("calculator-button_-").addEventListener("click", function () {
    tecladoActivo = true;
    if (regex_3.test(datoEntrada.value)) {
        datoEntrada.value = datoEntrada.value.substring(0, datoEntrada.value.length - 1) + "-";
    }
    else {
        if (regex_2.test(datoEntrada.value)) {
            datoEntrada.value = eval(datoEntrada.value) + "-";

        }
        else {
            datoEntrada.value = datoEntrada.value + "-";
            seRealizoCalculo = false;
        }
    }
});

document.getElementById("calculator-button_+").addEventListener("click", function () {
    tecladoActivo = true;
    if (regex_3.test(datoEntrada.value)) {
        datoEntrada.value = datoEntrada.value.substring(0, datoEntrada.value.length - 1) + "+";
    }
    else {
        if (regex_2.test(datoEntrada.value)) {
            datoEntrada.value = eval(datoEntrada.value) + "+";
        }
        else {
            datoEntrada.value = datoEntrada.value + "+";
            seRealizoCalculo = false;
        }
    }
});

document.getElementById("calculator-button_=").addEventListener("click", function () {

    tecladoActivo = true;
    if (!regex.test(datoEntrada.value)) {
        alert("El formato de operación no es valido");
    }
    else {
        datoEntrada.value = eval(datoEntrada.value);
        seRealizoCalculo = true;
    }

});

datoEntrada.addEventListener("click", function () {
    tecladoActivo = false;
});