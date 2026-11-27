

import { Department, Employee } from "./employee";

const emp1 = new Employee ("Alice", "Engineering");



emp1.work("project proposal");
emp1.display();

emp1.reportToManager();
emp1.assignManager("Bob");
emp1.reportToManager();

emp1.setPerformanceRating(5);

emp1.display();





