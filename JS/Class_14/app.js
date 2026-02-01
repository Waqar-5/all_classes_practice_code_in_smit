

var fNames = ["Mr.", "meer", "Khan", "Sher"]
var lNames = ["Ali", "Wali", "Majid"]
var fullNmaes = [];
for(var i =0; i < fNames.length; i++){
    for(var j = 0;j < lNames.length; j++){
        if(i === j){

            fullNmaes.push(fNames[i] + lNames[j])
        }
    }
}

console.log(fullNmaes);