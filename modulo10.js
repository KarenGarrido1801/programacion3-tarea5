function verificarCedula(entrada){
    try{
        valor = Number(entrada)
        entrada.length =11
    }
    catch{
        document.getElementById("aviso").textContent = "cedula invalida. digitos insuficientes"
        throw new Error("Error al introducir una cedula")
    }

    let cedula = entrada.toString().split("").map(Number);
    console.log(cedula);  

    var ultimoNumero=cedula[10];
    var esValida= false;
    var sumatoria=0;
    var total = 0;  

    for (let x =1; x<10; x=x+2)
    {
        cedula[x]= cedula[x]*2;
    }
    console.log(cedula);
    
    
    for (let i=0; i<10; i++)
    {
        if (cedula[i] > 9)
        {
            cedula[i] = cedula[i]-9;
        }

        sumatoria = sumatoria + cedula[i];
    }  
    
    total = sumatoria%10;
    if (ultimoNumero == total)
    {
        esValida = true;
        console.log("Esta cedula es valida segun el algoritmo del modulo 10")
        document.getElementById("aviso").textContent = "Esta cedula es valida segun el algoritmo del modulo 10"
        return;
    }

    total = 10 - total;

    console.log(total);  

    if (ultimoNumero == total)
    {
        esValida = true;
        console.log("Esta cedula es valida segun el algoritmo del modulo 10")
        document.getElementById("aviso").textContent = "Esta cedula es valida segun el algoritmo del modulo 10"
    }
    else
    {
        esValida = false;
        console.log("Esta cedula no es valida segun el algoritmo del modulo 10")
        document.getElementById("aviso").textContent = "Esta cedula no es valida segun el algoritmo del modulo 10 "
    }
}    
 


























// var numero1 = parseInt(window.prompt("ingresa un numero:"));
// var numero2 = parseInt(window.prompt("ingresa otro numero:"));

// if(numero1>numero2)
// {
//     alert(numero1 +" es mayor que " + numero2);
// }else{
//     alert(numero1 +" es menor que " + numero2);
// }

// var mifecha = prompt("ingrese una fecha dd/mm/aa")
// var fecha = new Date(mifecha);

// var dia = fecha.getDay();
// alert("dia "+dia);
