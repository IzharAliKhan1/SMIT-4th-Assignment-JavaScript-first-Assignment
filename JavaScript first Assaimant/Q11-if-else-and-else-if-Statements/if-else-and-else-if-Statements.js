let marks = prompt("Enter your marks:");

marks = Number(marks);

if(marks >= 80 && marks <= 100){
    alert("Grade: A1");
}
else if(marks >= 70 && marks < 79){
    alert("Grade: A");
}
else if(marks >= 60 && marks < 69){
    alert("Grade: B");
}
else if(marks >= 50 && marks < 59){
    alert("Grade: C");
}
else if(marks < 49 && marks >= 0){
    alert("Fail");
}
else{
    alert("Invalid Marks");
}