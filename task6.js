

let employees = [
    {
        id: 101,
        name: "Arun",
        department: "IT",
        salary: 45000,
        experience: 2,
        skills: ["HTML", "CSS", "JavaScript"],
        joiningDate: new Date("2022-06-15")
    },
    {
        id: 102,
        name: "Priya",
        department: "HR",
        salary: 55000,
        experience: 4,
        skills: ["Recruitment", "Communication", "Excel"],
        joiningDate: new Date("2020-03-10")
    },
    {
        id: 103,
        name: "Rahul",
        department: "Finance",
        salary: 65000,
        experience: 6,
        skills: ["Accounting", "Excel", "Tally"],
        joiningDate: new Date("2018-01-20")
    },
    {
        id: 104,
        name: "Anjali",
        department: "IT",
        salary: 75000,
        experience: 5,
        skills: ["JavaScript", "React", "Node.js"],
        joiningDate: new Date("2019-08-12")
    },
    {
        id: 105,
        name: "Vishnu",
        department: "Marketing",
        salary: 30000,
        experience: 1,
        skills: ["SEO", "Social Media", "Content Writing"],
        joiningDate: new Date("2023-02-01")
    },
    {
        id: 106,
        name: "Sneha",
        department: "IT",
        salary: 90000,
        experience: 7,
        skills: ["Java", "Python", "SQL"],
        joiningDate: new Date("2017-05-18")
    },
    {
        id: 107,
        name: "Akhil",
        department: "Sales",
        salary: 40000,
        experience: 3,
        skills: ["Communication", "Sales", "CRM"],
        joiningDate: new Date("2021-09-05")
    },
    {
        id: 108,
        name: "Meera",
        department: "Management",
        salary: 120000,
        experience: 10,
        skills: ["Leadership", "Management", "Communication"],
        joiningDate: new Date("2015-11-25")
    }
];



function displayEmployees(list = employees) {
    console.log("\n===== ALL EMPLOYEES =====");

    list.forEach(employee => {
        console.log(
            `ID: ${employee.id}, ` +
            `Name: ${employee.name}, ` +
            `Department: ${employee.department}, ` +
            `Salary: ₹${employee.salary}, ` +
            `Experience: ${employee.experience} years`
        );

        console.log(`Skills: ${employee.skills.join(", ")}`);

        console.log(
            `Joining Year: ${employee.joiningDate.getFullYear()}`
        );

        
        console.log(
            `Joining Month: ${employee.joiningDate.getMonth() + 1}`
        );

        
        if (employee.salary <= 30000) {
            console.log("Salary Category: Junior");
        } else if (employee.salary <= 60000) {
            console.log("Salary Category: Mid Level");
        } else {
            console.log("Salary Category: Senior");
        }

    });
}



function highSalaryEmployees() {
    let result = employees.filter(employee => employee.salary > 40000);

    console.log("\nSALARY ABOVE ₹40,000 ");

    result.forEach(employee => {
        console.log(employee.name, "₹" + employee.salary);
    });

    return result;
}



function searchEmployee(id) {
    let employee = employees.find(employee => employee.id === id);

    if (employee) {
        console.log("\nEMPLOYEE FOUND");
        console.log(employee);
        return employee;
    } else {
        console.log("Employee not found.");
        return null;
    }
}


function calculateTotalSalary() {
    let totalSalary = employees.reduce(
        (total, employee) => total + employee.salary,
        0
    );

    console.log("\nTotal Salary: ₹" + totalSalary);

    return totalSalary;
}




let hasHighSalary = employees.some(
    employee => employee.salary > 100000
);

console.log(
    "\nAny employee earning above ₹1,00,000?",
    hasHighSalary
);




let allHaveExperience = employees.every(
    employee => employee.experience >= 1
);

console.log(
    "Does every employee have at least 1 year experience?",
    allHaveExperience
);


function sortBySalary() {
    employees.sort((a, b) => b.salary - a.salary);

    console.log("\nSORTED BY SALARY ");

    employees.forEach(employee => {
        console.log(employee.name, "₹" + employee.salary);
    });
}

function addEmployee(employee) {
    employees.push(employee);
    console.log("\nEmployee added:", employee.name);
}


function deleteLastEmployee() {
    let removedEmployee = employees.pop();

    if (removedEmployee) {
        console.log(
            "Last employee removed:",
            removedEmployee.name
        );
    }
}

function addEmployeeAtBeginning(employee) {
    employees.unshift(employee);
    console.log(
        "Employee added at beginning:",
        employee.name
    );
}

function deleteFirstEmployee() {
    let removedEmployee = employees.shift();

    if (removedEmployee) {
        console.log(
            "First employee removed:",
            removedEmployee.name
        );
    }
}



let firstEmployee = employees[0];

let {
    name,
    department,
    salary
} = firstEmployee;

console.log("\n OBJECT DESTRUCTURING ");
console.log("Name:", name);
console.log("Department:", department);
console.log("Salary:", salary);



let [skill1, skill2, skill3] = firstEmployee.skills;

console.log("\nARRAY DESTRUCTURING ");
console.log("Skill 1:", skill1);
console.log("Skill 2:", skill2);
console.log("Skill 3:", skill3);




let newEmployeeArray = [...employees];

console.log(
    "\nNew employee array created using spread:",
    newEmployeeArray
);




function createEmployeeSkills(employeeName, ...skills) {
    console.log("\n===== REST OPERATOR =====");
    console.log("Employee:", employeeName);
    console.log("Skills:", skills);

    return {
        name: employeeName,
        skills: skills
    };
}

createEmployeeSkills(
    "Kiran",
    "JavaScript",
    "React",
    "MongoDB"
);



function deleteEmployee(id) {
    let index = employees.findIndex(
        employee => employee.id === id
    );

    if (index !== -1) {
        let deletedEmployee = employees.splice(index, 1);

        console.log(
            "\nEmployee deleted:",
            deletedEmployee[0].name
        );
    } else {
        console.log("Employee not found.");
    }
}




function getSalaryCategory(salary) {
    if (salary <= 30000) {
        return "Junior";
    } else if (salary <= 60000) {
        return "Mid Level";
    } else {
        return "Senior";
    }
}



function displayJoiningDateDetails() {
    

    employees.forEach(employee => {
        console.log(
            `${employee.name} - ` +
            `Year: ${employee.joiningDate.getFullYear()}, ` +
            `Month: ${employee.joiningDate.getMonth() + 1}`
        );
    });
}




let userId = prompt("Enter Employee ID to search:");

if (userId !== null) {
    let employeeId = Number(userId);
    searchEmployee(employeeId);
}


function employeeMenu() {

    let choice;

    do {
        choice = prompt(
            ` EMPLOYEE MANAGEMENT SYSTEM 

1. Display All Employees
2. Add Employee
3. Search Employee
4. Filter High Salary Employees
5. Calculate Total Salary
6. Sort By Salary
7. Delete Employee
8. Exit

Enter your choice:`
        );

        switch (choice) {

            case "1":
                displayEmployees();
                break;

            case "2": {
                let id = Number(prompt("Enter Employee ID:"));
                let name = prompt("Enter Employee Name:");
                let department = prompt("Enter Department:");
                let salary = Number(prompt("Enter Salary:"));
                let experience = Number(
                    prompt("Enter Experience in years:")
                );

                let skillsInput = prompt(
                    "Enter skills separated by comma:"
                );

                let skills = skillsInput
                    .split(",")
                    .map(skill => skill.trim());

                let joiningDate = new Date(
                    prompt("Enter joining date (YYYY-MM-DD):")
                );

                let newEmployee = {
                    id,
                    name,
                    department,
                    salary,
                    experience,
                    skills,
                    joiningDate
                };

                addEmployee(newEmployee);
                break;
            }

            case "3": {
                let id = Number(
                    prompt("Enter Employee ID to search:")
                );

                searchEmployee(id);
                break;
            }

            case "4":
                highSalaryEmployees();
                break;

            case "5":
                calculateTotalSalary();
                break;

            case "6":
                sortBySalary();
                break;

            case "7": {
                let id = Number(
                    prompt("Enter Employee ID to delete:")
                );

                deleteEmployee(id);
                break;
            }

            case "8":
                console.log("Exiting Employee Management System...");
                break;

            default:
                console.log("Invalid choice. Please try again.");
        }

    } while (choice !== "8");
}

