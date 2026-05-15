const ageDeterminer = function(age){
	if(age <= 12){
		return "child";
}

	else if(age >12 && age < 18){
		return "teen";
}


	else if(age >= 18){
		return "adult";
}
}

console.log(ageDeterminer(15));