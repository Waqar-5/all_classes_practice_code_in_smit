document.write("JS is connected...<br>");

var arr = [1,2,3,4,5]
document.write("original array: ", arr, "<br>" )

for (var i = 0; i < arr.length; i++){
    document.write("num ", i ,": " ,arr[i], "<br>")
}

var table = 2;
for (var i = 1; i <= 10; i++){
    // document.write("arr list: ", i, "<br>")
    document.write("arr list: ", i * table, "<br>")

}