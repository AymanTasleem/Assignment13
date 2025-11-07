// Chapter 5

// Qno:1
var a=+prompt("For Addition\nEnter your first number");
var b=+prompt("For Addition\nEnter your second number");
var c=a+b;
document.writeln("After Addition of "+a+" and "+b+" the result is "+c+"<br />");

// Qno:2
var d=+prompt("For Subtraction\nEnter your first number");
var e=+prompt("For Subtraction\nEnter your second number");
var f=d-e;
document.writeln("Ater Subtraction of "+d+" and "+e+" the result is "+f+"<br />");

var g=+prompt("For Multiplication\nEnter your first number");
var h=+prompt("For Multiplication\nEnter your second number");
var i=g*h;
document.writeln("After Multiplication  of "+g+" and "+h+" the result is "+i+"<br />");

var j=+prompt("For Division\nEnter your first number");
var k=+prompt("For Division\nEnter your second number");
var l=j/k;
document.writeln("After Division of "+j+" and "+k+" the result is "+l+"<br />");

var m=+prompt("For Modulus\nEnter your first number");
var n=+prompt("For Modulus\nEnter your second number");
var o=m%n;
document.writeln("The Modulus of "+m+" and "+n+" is "+o+"<br />");

document.writeln("<br />")

// Qno:3
var p;
document.writeln("Value after variable declaration is "+p+"<br />");
p=8;
document.writeln("Initial value is: "+p+"<br />");
var q=++p;
document.writeln("Value after increment is: "+q+"<br />");
var r=7;
var s=q+r;
document.writeln("Value after addition is: "+s+"<br />");
var t=--s;
document.writeln("Value after decrement is: "+t+"<br />");
var u=t/3;
document.writeln("The remainder is: "+u+"<br />");

document.writeln("<br />")

// Qno:4
var ticketPrice=600;
var total=600*5;
document.writeln("Total cost to buy 5 tickets is: "+total+" PKR "+"<br />");

document.writeln("<br />")

// Qno:5
var table=7;
var one=table*1;
var two=table*2;
var three=table*3;
var four=table*4;
var five=table*5;
var six=table*6;
var seven=table*7;
var eight=table*8;
var nine=table*9;
var ten=table*10;
document.writeln("<b>Table of 7</b>"+"<br />"+"7 x 1 = "+one+"<br />"+"7 x 2 = "+two+"<br />"+"7 x 3 = "+three+"<br />"+"7 x 4 = "+four+"<br />"+"7 x 5 = "+five+"<br />"+"7 x 6 = "+six+"<br />"+"7 x 7 = "+seven+"<br />"+"7 x 8 = "+eight+"<br />"+"7 x 9 = "+nine+"<br />"+"7 x 10 = "+ten+"<br />");

document.writeln("<br />")

// Qno:6
// For conversion of Celsius into Fahrenhite
var celsius=36;
var fahrenhite=(celsius*9/5)+32;
document.writeln("36°C is "+fahrenhite+" °F "+"<br />");
// For conversion of Fahrenhite into Celsius
var fahrenhite=70;
var celsius=(fahrenhite-32)*5/9;
document.writeln("22°F is "+celsius+" °C "+"<br />");

document.writeln("<br />")

// Qno:7
document.writeln("<b>Shopping Cart</b><br />");
var item1=700;
var item2=1000;
var quantityItem1=2;
var quantityItem2=4;
var shippingCharges=200;
document.writeln("Price of item 1 is "+item1+"<br />"+"Price of item 2 is "+item2+"<br />"+"Odered Quantity of item 1 is "+quantityItem1+"<br />"+"Odered Quantity of item 2 is "+quantityItem2+"<br />"+"Shipping Charges "+shippingCharges+"<br />");
var totalPrice=item1+item2+quantityItem1+quantityItem2+shippingCharges;
document.writeln("<br />"+"Total cost of your order is "+totalPrice+"<br />");

// Qno:8
document.writeln("<br /><b>Mark Sheet</b><br />");
var totalMarks= 550;
var marksObtained=426;
var percentage=(marksObtained/totalMarks)*100;
document.writeln("Total Marks= "+totalMarks+"<br />"+"Marks Obtained= "+marksObtained+"<br />"+"Percentage= "+percentage+" % "+"<br />");

// Qno:9
document.writeln("<br /><b>Currency in PKR</b><br />");
var oneDollar= 282.6;
var oneRiyal= 74.88;
var rupees=(oneDollar*10)+(oneRiyal*25);
document.writeln("Total Currency in PKR: "+rupees+"<br /><br />");

// Qno:10
var num=56;
var answer=num+5*10/2;
document.writeln("Number= "+num+"<br />"+"After calculation the answer is: "+answer+"<br />");

// Qno:11
document.writeln("<br /><b>Age Calculater</b><br />");
var currentYear=2025;
var birthYear=2005;
var age=currentYear-birthYear;
document.writeln("Current Year: "+currentYear+"<br />"+"Birth Year: "+birthYear+"<br />"+"Your Age is: "+age+"<br />");

// Qno:12
document.writeln("<br /><b>The Geometrizer</b><br />");
var radius=30;
var circumference=2*3.14*radius;
var area=3.14*radius*radius
document.writeln("Radius of a circle: "+radius+"<br />"+"The Circumference of a circle is: "+circumference+"<br />"+"The Area of a circle is: "+area+"<br />");

// Qno:13
document.writeln("<br /><b>The Lifetime Supply Calculater</b><br />");
var favSnack="Chips";
var currentAge=15;
var maxAge=65;
var perDay=3;
var totalSnacks=(maxAge-currentAge)*perDay;
document.writeln("Favourite Snack: "+favSnack+"<br >"+"Current Age: "+currentAge+"<br />"+"Estimated Maximum Age: "+maxAge+"<br />"+"Amount of snacks per day: "+perDay+"<br />"+"You will need "+ totalSnacks +" Chips to last you until the ripe old age of "+maxAge+"<br />");

document.writeln("<br />")