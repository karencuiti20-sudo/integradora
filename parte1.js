//parte 1
let primera;
let segunda;
let tercera;
let cuarta;
let quinta;
let sexta;

//parte 2
primero = 3;
primero +=4;
console.log(primero);

//parte 3
segundo = 10;
segundo -= 3;
console.log(segundo);


//parte 4
tercero = 5;
tercero *= 2;
console.log(tercero);


//parte 5
tercera = 21;
cuarta = tercera / 1.5;
console.log(cuarta);

//parte 6
console.log(typeof cuarta);

//parte 7
cuarta =14;
quinta = cuarta % 2;
console.log(quinta);

if (quinta === 0) {
    quinta += 15; 
} else {
    quinta += 20;
}   
console.log(quinta);

//parte 8
quinta = 15;
sexta = quinta ** 3;
console.log(sexta);

//parte 9
sexta = 3375;
septima = sexta ++;
console.log(septima);

//parte 10
sexta = 3375;
octava = sexta --;
console.log(sexta);
console.log(octava);

//parte 11
sexta = 3376;
septimo = 3376;
octava = 3377;
let novena = sexta + septimo + octava;
console.log(sexta);
console.log(septimo);
console.log(octava);
console.log(novena);


//parte 12
novena= 10129;
let decimo = --novena;
console.log(decimo);
console.log(novena);

//parte 13
 novena = 10129;
let decimaprimera = novena --;
console.log(novena);
console.log(decimaprimera);

//parte 14
let decimasegunda = 10;
let decimatercera = 20;
let decimacuarta = ++ decimasegunda * decimatercera--;
console.log(decimacuarta);

// Ejercicio 15
console.log(decimasegunda);
console.log(decimatercera);


//parte 16
const HORAS = 8;
let diasTrabajados = 20;
let horasTrabajadas;
horasTrabajadas = diasTrabajados;
horasTrabajadas *= HORAS;
console.log(horasTrabajadas);

//parte 17
let diasCobrados = diasTrabajados;
diasTrabajados = 5;
diasCobrados = 20;
diasCobrados += diasTrabajados;
console.log(diasCobrados + " dias cobrados");

//parte 18
const horasinicial = 9;
const horasretiro = 13;
const almuerzo = 1;

const noAlmuezo = "";

let horasTrabajados = horasretiro - horasinicial;

if (noAlmuezo) {
    horasTrabajados -= almuerzo;
}
console.log(`Horas trabajadas el 27/2:   ${horasTrabajados}`);

//parte 19
let miEdad =29;
let numeroFavorito= 14;
console.log(miEdad >= numeroFavorito);
console.log(miEdad < numeroFavorito); 

//parte 20
let nombre = "Karen";
let peso = 70;
let altura = 1.61;
miEdad = 29;
numeroFavorito = 14;
console.log(`mi Nombre es ${nombre} y tengo ${miEdad} años mi numero Favorito es ${numeroFavorito} mido ${altura} metros y peso ${peso} kg`); 

//parte 21
let edadDocente =28; 
console.log(`¿mi edad es igual a la de mi docente? ${miEdad === edadDocente}`); 



//parte 22
let libretaConducir = "true";
let poseeVehiculo = "false";
let edad = 18;


if (edad >= 18 && libretaConducir && poseeVehiculo) {
    console.log("Puedes conducir tu vehiculo propio");
} else if (edad >= 18 && libretaConducir && !poseeVehiculo) {
    console.log("Puedes conducir, pero no tienes un vehiculo propio");
} else if (edad >= 18 && !libretaConducir && poseeVehiculo) {
    console.log("Tienes un vehiculo, pero no puedes conducir legalmente");
} else {
    console.log("No puedes conducir");
}

//parte 23
numeroFavorito = 14;
let esMayorOIgual = numeroFavorito >= 10;
let mensaje = esMayorOIgual ? "tu numero favorito es mayor o igual a 10" : "tu numero favorito es menor a 10";
console.log(mensaje);

//parte 24
let dia ="martes";
switch (dia) {
    case "lunes":
        console.log("lunes");
        break;
    case "martes":
        console.log("Programación de FullStack e Ingieniería de Software");
        break;
    case "miércoles":
        console.log("miércoles");
        break;
    case "jueves":
        console.log("UTULab,Programación de FullStack e Ingieniería de Software ");
        break;
    case "viernes":
        console.log("viernes");
     break;
    default:
        console.log("Fin de semana de clases");
}

//parte 25
console.log(typeof primera);
console.log(typeof segunda);
console.log(typeof tercera);
console.log(typeof cuarta);
console.log(typeof quinta);
console.log(typeof sexta);
console.log(typeof septima);
console.log(typeof octava);
console.log(typeof novena);
console.log(typeof decimo);
console.log(typeof decimaprimera);
console.log(typeof decimasegunda);
console.log(typeof decimatercera);
console.log(typeof decimacuarta);
console.log(typeof HORAS);
console.log(typeof diasTrabajados);
console.log(typeof horasTrabajadas);
console.log(typeof diasCobrados);
console.log(typeof horasinicial);
console.log(typeof horasretiro);
console.log(typeof almuerzo);
console.log(typeof noAlmuezo);
console.log(typeof edadDocente);
console.log(typeof libretaConducir);
console.log(typeof poseeVehiculo);
console.log(typeof edad);
console.log(typeof dia);
console.log(typeof mensaje);
console.log(typeof esMayorOIgual);
console.log(typeof miEdad); 
console.log(typeof numeroFavorito); 
console.log(typeof nombre); 
console.log(typeof esEstudiante); 
console.log(typeof peso); 
console.log(typeof altura); 
console.log(typeof tieneLibreta); 
console.log(typeof poseeVehiculo);