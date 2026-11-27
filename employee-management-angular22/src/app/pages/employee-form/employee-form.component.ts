import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { EmployeePayload } from '../../models/employee';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './employee-form.component.html'
})
export class EmployeeFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(EmployeeService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly employeeId = signal<number | null>(null);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly errorMessage = signal('');
  readonly isEdit = () => this.employeeId() !== null;

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    dept: ['', [Validators.required, Validators.maxLength(60)]],
    age: [18, [Validators.required, Validators.min(18), Validators.max(100)]],
    salary: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit(): void {
    const idValue = this.route.snapshot.paramMap.get('id');
    if (!idValue) return;
    const id = Number(idValue);
    if (!Number.isInteger(id) || id <= 0) {
      this.router.navigate(['/not-found']);
      return;
    }
    this.employeeId.set(id);
    this.loading.set(true);
    this.service.getById(id).subscribe({
      next: employee => {
        this.form.patchValue({
          name: employee.name,
          dept: employee.dept,
          age: employee.age,
          salary: employee.salary
        });
        this.loading.set(false);
      },
      error: error => {
        this.errorMessage.set(error?.error?.message || 'Employee not found or could not be loaded.');
        this.loading.set(false);
      }
    });
  }

  submit(): void {
    this.errorMessage.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: EmployeePayload = this.form.getRawValue();
    this.saving.set(true);
    const id = this.employeeId();
    const request = id === null ? this.service.create(payload) : this.service.update(id, payload);

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.router.navigate(['/employees']);
      },
      error: error => {
        this.errorMessage.set(error?.error?.message || (id === null ? 'Unable to add employee.' : 'Unable to update employee.'));
        this.saving.set(false);
      }
    });
  }
}