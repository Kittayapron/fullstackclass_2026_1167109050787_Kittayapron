export interface Course {
    readonly id: number;
    title: string;
    credit: number;
}

export class Employee {
    readonly id: number;
    name: string;
    position: string;
    salary: number;

    constructor(id: number, name: string, position: string, salary: number) {
        this.id = id;
        this.name = name;
        this.position = position;
        this.salary = salary;
    }
}