

import { Employee } from "./employee";
import { Manager } from "./manager";


const bob = new Manager ("Bob", "Engineering");


const alice = new Employee("Alice", "Marketing");
const david = new Employee("David", "Sales");

bob.addTeamMember(alice);
bob.addTeamMember(david);

bob.teamReport();

bob.work("team planning");
bob.reportToManager();