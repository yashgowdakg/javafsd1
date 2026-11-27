export interface Employee {
  id?: number;
  name: string;
  dept: string;
  age: number;
  salary: number;
}

export type EmployeePayload = Omit<Employee, 'id'>;