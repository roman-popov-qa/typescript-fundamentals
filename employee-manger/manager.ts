

import { Employee } from "./employee";

export class Manager extends Employee {
    private team: Employee[] = [];

    addTeamMember(employee: Employee): void {
        this.team.push(employee);

    }
    teamReport(): void {
    console.log(`${this.name}'s team:`);
    for (const employee of this.team) {
        console.log(employee.name);
    }
}
    }
