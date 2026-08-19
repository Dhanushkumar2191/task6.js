let employees = [
{
id: 101,
name: "Arun",
department: "IT",
salary: 45000,
experience: 2,
skills: ["HTML", "CSS", "JavaScript"],
joiningDate: new Date("2023-06-15")
},
{
id: 102,
name: "Priya",
department: "HR",
salary: 55000,
experience: 4,
skills: ["Communication", "Recruitment", "Excel"],
joiningDate: new Date("2022-04-10")
},
{
id: 103,
name: "Karthik",
department: "Finance",
salary: 35000,
experience: 2,
skills: ["Excel", "Accounting", "Tally"],
joiningDate: new Date("2024-01-20")
},
{
id: 104,
name: "Divya",
department: "IT",
salary: 75000,
experience: 5,
skills: ["Java", "SQL", "Selenium"],
joiningDate: new Date("2021-08-12")
},
{
id: 105,
name: "Rahul",
department: "Testing",
salary: 65000,
experience: 3,
skills: ["Manual Testing", "Java", "Selenium"],
joiningDate: new Date("2023-02-18")
},
{
id: 106,
name: "Sneha",
department: "Marketing",
salary: 30000,
experience: 1,
skills: ["SEO", "Content", "Marketing"],
joiningDate: new Date("2025-01-05")
},
{
id: 107,
name: "Vijay",
department: "IT",
salary: 120000,
experience: 7,
skills: ["JavaScript", "React", "Node.js"],
joiningDate: new Date("2019-11-25")
},
{
id: 108,
name: "Meena",
department: "Support",
salary: 40000,
experience: 2,
skills: ["Communication", "Support", "Excel"],
joiningDate: new Date("2024-06-30")
}
];

function displayEmployees() {
employees.forEach(function(employee) {
console.log(employee);
});
}

let highSalaryEmployees = employees.filter(function(employee) {
return employee.salary > 40000;
});

console.log("Salary above 40000:", highSalaryEmployees);

function searchEmployee(id) {
let employee = employees.find(function(employee) {
return employee.id === id;
});

console.log("Employee:", employee);
return employee;
}


function calculateTotalSalary() {
let total = employees.reduce(function(sum, employee) {
return sum + employee.salary;
}, 0);

console.log("Total Salary:", total);
return total;
}

let salaryCheck = employees.some(function(employee) {
return employee.salary > 100000;
});

console.log("Salary above 100000:", salaryCheck);

let experienceCheck = employees.every(function(employee) {
return employee.experience >= 1;
});

console.log("Everyone has 1+ year experience:", experienceCheck);

let sortedEmployees = [...employees].sort(function(a, b) {
return b.salary - a.salary;
});

console.log("Sorted Employees:", sortedEmployees);

let newEmployee = {
id: 109,
name: "Ravi",
department: "IT",
salary: 50000,
experience: 3,
skills: ["Java", "SQL"],
joiningDate: new Date("2024-03-10")
};

employees.push(newEmployee);
console.log("After push:", employees);

employees.pop();
console.log("After pop:", employees);

employees.unshift(newEmployee);
console.log("After unshift:", employees);

employees.shift();
console.log("After shift:", employees);

let { name, department, salary } = employees[0];

console.log(name);
console.log(department);
console.log(salary);


let [skill1, skill2, skill3] = employees[0].skills;

console.log(skill1);
console.log(skill2);
console.log(skill3);


let newEmployees = [...employees];

console.log("New Employee Array:", newEmployees);

function employeeSkills(name, ...skills) {
console.log("Employee:", name);
console.log("Skills:", skills);
}

employeeSkills("Gopi", "Java", "Selenium", "SQL");

function addEmployee(employee) {
employees.push(employee);
}

function deleteEmployee(id) {
employees = employees.filter(function(employee) {
return employee.id !== id;
});
}



function salaryCategory(salary) {

if (salary <= 30000) {
return "Junior";
}
else if (salary <= 60000) {
return "Mid Level";
}
else {
return "Senior";
}
}

employees.forEach(function(employee) {
console.log(
employee.name,
salaryCategory(employee.salary)
);
});


employees.forEach(function(employee) {

console.log(
employee.name,
"Year:",
employee.joiningDate.getFullYear(),
"Month:",
employee.joiningDate.getMonth() + 1
);

});



let id = Number(prompt("Enter Employee ID:"));

searchEmployee(id);



function menu() {

let choice;

do {

choice = prompt(
"1. Display All Employees\n" +
"2. Add Employee\n" +
"3. Search Employee\n" +
"4. Filter High Salary Employees\n" +
"5. Calculate Total Salary\n" +
"6. Sort By Salary\n" +
"7. Delete Employee\n" +
"8. Exit"
);

switch (choice) {

case "1":
displayEmployees();
break;

case "2":

let employee = {
id: Number(prompt("Enter ID:")),
name: prompt("Enter Name:"),
department: prompt("Enter Department:"),
salary: Number(prompt("Enter Salary:")),
experience: Number(prompt("Enter Experience:")),
skills: prompt("Enter Skills:").split(","),
joiningDate: new Date(prompt("Enter Joining Date:"))
};

addEmployee(employee);
console.log("Employee Added");
break;

case "3":

let searchId = Number(prompt("Enter Employee ID:"));
searchEmployee(searchId);
break;

case "4":

console.log(
employees.filter(function(employee) {
return employee.salary > 40000;
})
);
break;

case "5":
calculateTotalSalary();
break;

case "6":

console.log(
[...employees].sort(function(a, b) {
return b.salary - a.salary;
})
);
break;

case "7":

let deleteId = Number(prompt("Enter Employee ID:"));
deleteEmployee(deleteId);
console.log("Employee Deleted");
break;

case "8":
console.log("Exit");
break;

default:
console.log("Invalid Choice");
}

} while (choice !== "8");
}
