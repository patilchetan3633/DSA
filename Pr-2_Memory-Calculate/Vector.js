class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }

    display() {
        console.log(`ID: ${this.id}, Name: ${this.name}`);
    }
}

class StudentManagement {
    constructor() {
        this.students = [];
    }

  
    addStudent(id, name) {
        const student = new Student(id, name);
        this.students.push(student);
        console.log("Student Added Successfully");
    }

    
    displayStudents() {
        if (this.students.length === 0) {
            console.log("No Students Found");
            return;
        }

        console.log("Student List:");
        this.students.forEach(student => student.display());
    }

    searchStudent(id) {
        const student = this.students.find(s => s.id === id);

        if (student) {
            console.log("Student Found:");
            student.display();
        } else {
            console.log("Student Not Found");
        }
    }

    
    removeStudent(id) {
        const index = this.students.findIndex(s => s.id === id);

        if (index !== -1) {
            this.students.splice(index, 1);
            console.log("Student Removed Successfully");
        } else {
            console.log("Student Not Found");
        }
    }
}


const sms = new StudentManagement();

sms.addStudent(1, "Amrit");
sms.addStudent(2, "Rahul");

sms.displayStudents();

sms.searchStudent(1);

sms.removeStudent(2);

sms.displayStudents();