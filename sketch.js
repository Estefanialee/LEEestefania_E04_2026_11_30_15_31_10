 let hLargo = 184; 
 let mLargo = 140; 
 let sLargo = 90; 

function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES);
  
}

function draw() {
  //definí los tiempos 
  let h = hour();
  let m = minute();
  let s = second(); 
  translate(width/2, height/2); //moví el punto 0.0 a la mitad
  rotate(-90); //rote el angulo para que quedara justo en la mitad arriba (a las 12)
  circulosfondo(h);


if (h >= 6 && h < 18) { //es de día a partir de las 6am 
//if (h >= 12) {
  background(103, 194, 117);
  //solo el sol
  fill(255, 200, 50);
  noStroke();
  circle(0, 0, 30);
  
  stroke(255, 200, 50);
  strokeWeight(4);
  line(0, -25, 0, -40); //izquierda
  line(0, 25, 0, 40);   //derecha
  line(-40, 0, -25, 0);  //abajo
  line(40, 0, 25, 0);    //arriba
  line(-17, 17, -28, 28); //abajo derecha
  line(-17, -17, -28, -28);     //abajo izquierda
  line(17, -17, 28, -28);     //arriba izquierda
  line(17, 17, 28, 28);      //arriba derecha 

} else {
  //es de noche a partir de las 6pm
  //solo la luna
  fill(230);
  noStroke();
  circle(0, 0, 60);
  // Círculo que crea la forma de luna
  fill(45, 79, 189);
  circle(6, 15, 60);
  
  
} 
  //el reloj representado en bolitas 
  let h12 = (h % 12);
  let hÁngulo = map(h12, 0, 12, 0, 360);
  // let hAngle = map(h-12, 0, 12, 0, 360);
  let mÁngulo = map(m, 0, 60, 0, 360);
  let sÁngulo = map(s, 0, 60, 0, 360);

  let hx = hLargo*cos(hÁngulo);
  let hy = hLargo*sin(hÁngulo); 
  let mx = mLargo*cos(mÁngulo);
  let my = mLargo*sin(mÁngulo); 
  let sx = sLargo*cos(sÁngulo);
  let sy = sLargo*sin(sÁngulo); 


if (h >= 6 && h < 18) { //día - cambia color de los marcadores de tiempo
  //if (h >= 12) {
  fill(255, 223, 32);
  ellipse(hx, hy, 20, 20);
  fill(255, 223, 32);
  ellipse(mx, my, 20, 20);
  fill(255, 223, 32);
  ellipse(sx, sy, 20, 20);
} else{ //noche - vuelve a cambiar color de los marcadores de tiempo
  fill(41, 207, 198);
  ellipse(hx, hy, 20, 20);
  fill(41, 207, 198);
  ellipse(mx, my, 20, 20);
  fill(41, 207, 198);
  ellipse(sx, sy, 20, 20);
  
} 
}

function circulosfondo(h) { 
  noStroke();
  
if (h >= 6 && h < 18) { //día - cambia color ellipses del fondo (más clarito)
 //if (h >= 12) {
  background(0, 160, 230);
  fill(5, 180, 255)
  circle (0, 0, 390);
  fill(46, 192, 255)
  circle (0, 0, 300);
  fill(66, 198, 255)
  circle (0, 0, 200);
  fill(115, 213, 240)
  circle (0, 0, 100);
} else { //noche - cambia color ellipses del fondo (más oscuro)
  background(7, 16, 48);
  fill(3, 23, 89)
  circle (0, 0, 390);
  fill(14, 43, 138)
  circle (0, 0, 300);
  fill(14, 51, 173)
  circle (0, 0, 200);
  fill(45, 79, 189)
  circle (0, 0, 100);
}  
}
//Este ejercicio muestra el tiempo de una forma diferente a un reloj tradicional. En vez de usar números, uso formas y colores para mostrar las horas y diferenciar el día y la noche. Esto se relaciona con Wajcman porque ella explica que la tecnología no solo organiza el tiempo, sino que también cambia la forma en que lo entendemos y vivimos. Mi proyecto busca mostrar que el tiempo puede representarse de una manera menos racional y más visual.