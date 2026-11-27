import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent implements OnInit {
  private readonly employeeService = inject(EmployeeService);
  readonly employees = signal<Employee[]>([]);
  readonly searchTerm = signal('');
  readonly loading = signal(true);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly deletingId = signal<number | null>(null);

  readonly filteredEmployees = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return this.employees();
    return this.employees().filter(employee =>
      [employee.name, employee.dept, String(employee.id), String(employee.age)]
        .some(value => value.toLowerCase().includes(term))
    );
  });

  readonly departmentCount = computed(() => new Set(this.employees().map(employee => employee.dept.trim().toLowerCase()).filter(Boolean)).size);

  readonly totalPayroll = computed(() =>
    this.employees().reduce((sum, employee) => sum + Number(employee.salary || 0), 0)
  );

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.employeeService.getAll().subscribe({
      next: data => {
        this.employees.set(data ?? []);
        this.loading.set(false);
      },
      error: error => {
        this.errorMessage.set(this.readError(error, 'Could not load employees. Check that Spring Boot is running.'));
        this.loading.set(false);
      }
    });
  }

  deleteEmployee(employee: Employee): void {
    if (employee.id == null) return;
    const confirmed = window.confirm(`Delete ${employee.name}? This action cannot be undone.`);
    if (!confirmed) return;

    this.deletingId.set(employee.id);
    this.errorMessage.set('');
    this.successMessage.set('');
    this.employeeService.delete(employee.id).subscribe({
      next: () => {
        this.employees.update(items => items.filter(item => item.id !== employee.id));
        this.successMessage.set(`${employee.name} was deleted.`);
        this.deletingId.set(null);
      },
      error: error => {
        this.errorMessage.set(this.readError(error, 'Unable to delete this employee.'));
        this.deletingId.set(null);
      }
    });
  }

  private readError(error: unknown, fallback: string): string {
  const response = error as {
    error?: string | { message?: string };
  };

  if (typeof response?.error === 'string') {
    return response.error || fallback;
  }

  if (response?.error && typeof response.error === 'object') {
    return response.error.message || fallback;
  }

  return fallback;
}
}