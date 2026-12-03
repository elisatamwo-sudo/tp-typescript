const student = { name: "Léo", grade: 14 };
function updateGrade(student: { name: string; grade: number }, newGrade: number) {
return{student , Grade : newGrade} ;

}
const Update = updateGrade (student, 17);

console.log(student); 
