

export type Department = "Engineering" | "Marketing" | "Sales" | "HR";

export class Employee {
    public name: string;
    public department: Department;
    protected performanceRating: number = 0;
    private manager?: string;

    constructor(name: string, department: Department) {
        this.name = name;
        this.department = department;
    }

    setPerformanceRating(rating: number): void {
        this.performanceRating = rating;

    }

    work(task: string): void {
        console.log(`${this.name} is working on the ${task}`);
        this.performanceRating++;
    }
    display(): void {
        console.log(`${this.name} from ${this.department} with performance rating ${this.performanceRating}`);

    }

    assignManager(managerName: string): void {
        this.manager = managerName;

    }
    reportToManager(): void {
        if (this.manager) {
            console.log(`${this.name} is reporting to her manager ${this.manager}.`)
        }
        else {
            console.log(`${this.name} has no manager assigned.`)
        }

    }



}
