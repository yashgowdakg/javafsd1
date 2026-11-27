package com.bms.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;


import com.bms.entity.Employee;
import com.bms.exception.IdNotFoundException;
import com.bms.exception.InvalidAgeException;




public interface EmployeeService {

  
    // CREATE
    public Employee addEmployee(Employee employee) throws InvalidAgeException ;
        
    

    // READ ALL
    public List<Employee> getAllEmployees() ;
        
    

    // READ BY ID
    public Employee getEmployeeById(int id) throws IdNotFoundException;
    	
    

        

    // UPDATE
    public Employee updateEmployee(int id, Employee newEmployee) throws IdNotFoundException ;

        

 

    // DELETE
    public String deleteEmployee(int id) throws IdNotFoundException ;

        

    
}