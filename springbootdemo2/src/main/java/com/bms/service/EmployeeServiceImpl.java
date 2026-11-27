package com.bms.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bms.entity.Employee;
import com.bms.exception.IdNotFoundException;
import com.bms.exception.InvalidAgeException;
import com.bms.repository.EmployeeRepository;

@Service
public class EmployeeServiceImpl implements EmployeeService {
	@Autowired
	EmployeeRepository employeeRepository;

	@Override
	public Employee addEmployee(Employee employee) throws InvalidAgeException {
		if(employee.getAge()<18) {
			throw new InvalidAgeException("Invalid Age");
		}
		   return employeeRepository.save(employee);
	}

	@Override
	public List<Employee> getAllEmployees()  {
		// TODO Auto-generated method stub
		 return employeeRepository.findAll();
	}

	@Override
	public Employee getEmployeeById(int id) throws IdNotFoundException{
		// TODO Auto-generated method stub
		 return employeeRepository.findById(id)
	                .orElseThrow(() ->
	                    new IdNotFoundException("Employee ID " + id + " not found"));
	}

	@Override
	public Employee updateEmployee(int id, Employee newEmployee) throws IdNotFoundException {
		  Employee oldEmployee = employeeRepository.findById(id)
	                .orElseThrow(() ->
	                    new IdNotFoundException("Employee ID " + id + " not found"));

	        oldEmployee.setName(newEmployee.getName());
	        oldEmployee.setDept(newEmployee.getDept());
	        oldEmployee.setSalary(newEmployee.getSalary());
	        oldEmployee.setAge(newEmployee.getAge());

	        return employeeRepository.save(oldEmployee);
	}

	@Override
	public String deleteEmployee(int id) throws IdNotFoundException{
		  Employee employee = employeeRepository.findById(id)
	                .orElseThrow(() ->
	                    new IdNotFoundException("Employee ID " + id + " not found"));

	        employeeRepository.delete(employee);

	        return "Employee deleted successfully";
	}
	


}
