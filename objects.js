// let person=
// {
//     name:"Naresh",
//     age:18
// };
// console.log(person.name);
// console.log(person['name']);
// console.log(person.age);
// console.log(person['age']);
// console.log(person);

// let{name}=person;
// console.log(name);

// person.gender='male';
// console.log(person);

let person=
{
    firstName:"naresh kumar reddy",
    lastName:"buchupalli",
    age:20,
    run:function()
    {
        console.log("running")
        return "done"
    },
    habits:["coding","learning new things","self disciplined"],
    skills:{
       programming:["java","python","webTechnologies"],
       databases:["mysql","mongodb"],
       technical:["machinelearning","OOPS","JDBC"],
       Tools:["git","github","maven"]
    },
};
console.log(person);
console.log(person.run());
console.log(person.habits[1]);
console.log(person["habits"][2]);
console.log(person.skills.technical[2]);
console.log(person["skills"]["technical"][2]);