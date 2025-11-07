// Chapter 6,7,8,9

// Qno:1
var x=+prompt("Give me a number to find the value of x.");
// Result
document.writeln("<b>Result:</b><br />"+"The value of x is: "+ x-- +"<br />");
document.writeln("<br />");
// // Pre-increment
document.writeln("The value of ++x is: "+ ++x +"<br />"+"Now the value of x is: "+ ++x +"<br />");
document.writeln("<br />");
// // Post-increment
document.writeln("The value of x++ is: "+ x++ +"<br />"+"Now the value of x is: "+ x++ +"<br />");
document.writeln("<br />");
// // Pre-decrement
document.writeln("The value of --x is: " + --x +"<br />"+"Now the value of x is: "+ --x +"<br />");
document.writeln("<br />");
// // Post-decrement
document.writeln("The value of x-- is: " + x-- +"<br />"+"Now the value of x is: "+ x-- +"<br />");

document.writeln("<br />");

// Qno:2
var a=2;
var b=1;
document.writeln("a is: "+a+"<br />"+"b is: "+b+"<br />");
var result=--a - --b + ++b + b--;
document.writeln("Result is: "+result+"<br />");
// Output
document.writeln("<b>Steps for Output</b>"+"<br />"+"First --a = 1"+"<br />"+"Second --a - --b = 1-0"+"<br />"+"Third --a - --b + ++b= 1-0+2"+"<br />"+"Forth --a - --b + ++b + b--= 1-0+2+0"+"<br />"+"The the result is: 3"+"<br />");

// Qno:3
var name=prompt("What is your name?");
alert(" Hello! "+name+"\nHow are you?");

// Qno:4
var table=+prompt("Give a number to generate a table.");
document.writeln("<br /><b>Table of "+table+"</b>"+"<br />");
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
document.writeln(table+" x 1 = "+one+"<br />"+table+" x 2 = "+two+"<br />"+table+" x 3 = "+three+"<br />"+table+" x 4 = "+four+"<br />"+table+" x 5 = "+five+"<br />"+table+" x 6 = "+six+"<br />"+table+" x 7 = "+seven+"<br />"+table+" x 8 = "+eight+"<br />"+table+" x 9 = "+nine+"<br />"+table+" x 10 = "+ten+"<br />");

// Qno:5
// For Subjects
var subjectOne=prompt("Tell me your first subject");
var subjectTwo=prompt("Tell me your second subject");
var subjectThree=prompt("Give me your third subject");
// Marks Obtained
var subjectOnemarks=prompt("Marks obtained by you in first subect");
var subjectTwomarks=prompt("Marks obtained by you in second subect");
var subjectThreemarks=prompt("Marks obtained by you in third subect");
// Calculation
var totalMarks=100;
var subjectOnepercentage=(subjectOnemarks/totalMarks)*100;
var subjecttwopercentage=(subjectTwomarks/totalMarks)*100;
var subjectthreepercentage=(subjectThreemarks/totalMarks)*100;
var totalll=totalMarks*3
var marksObtained=subjectOnemarks+subjectTwomarks+subjectThreemarks;
var percentage=(marksObtained/totalll)*100;
document.writeln("<br /><b>Subject  TotalMarks  MarksObtained  Percentage</b><br />"+subjectOne+"   "+totalMarks+"   "+subjectOnemarks+"   "+subjectOnepercentage+"<br />"+"   "+subjectTwo+"   "+totalMarks+"   "+subjectTwomarks+"   "+subjecttwopercentage+"<br />"+"   "+subjectThree+"   "+totalMarks+"   "+subjectThreemarks+"   "+subjectthreepercentage+"<br />"+"  "+"<b>"+"   "+totalll+"   "+marksObtained+"   "+percentage+"</b>");