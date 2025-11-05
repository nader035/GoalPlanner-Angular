import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth-service';
import { PageContainer } from '../../../shared/components/page-container/page-container';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DashboardService } from '../../../core/services/dashboard-service';
@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, PageContainer, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup implements OnInit {
  isLoading = false;
  errorMessage = '';
  userForm!: FormGroup;
  private authService = inject(AuthService);
  private dashboardService = inject(DashboardService);
  private route = inject(Router);
  private fb = inject(FormBuilder);
  ngOnInit(): void {
    this.createForm();
  }
  createForm() {
    this.userForm = this.fb.group({
      name: [
        '',
        {
          validators: [Validators.required],
        },
      ],
      email: [
        '',
        {
          validators: [Validators.required, Validators.email],
        },
      ],
      passwords: this.fb.group(
        {
          password: [
            '',
            {
              validators: [Validators.required, Validators.minLength(6)],
            },
          ],
          confirmPassword: [
            '',
            {
              validators: [Validators.required],
            },
          ],
        },
        { validators: this.authService.passwordMatchValidator }
      ),
    });
  }
  get userFormIsInvalid() {
    const form = this.userForm;
    return form.invalid && form.dirty;
  }
  get emailIsInvalid() {
    const email = this.userForm.get('email');
    return email?.invalid && email.dirty && email.touched;
  }
  get emailExists() {
    const email = this.userForm.get('email');
    return email?.value && this.errorMessage === 'This email already exists!';
  }
  get nameIsInvalid() {
    const name = this.userForm.get('name');
    return name?.invalid && name.dirty && name.touched;
  }
  get passwordsIsInvalid() {
    const passwords = this.userForm.get('passwords');
    const confirmPassword = passwords?.get('confirmPassword');
    return passwords?.invalid && (passwords.dirty || passwords.touched) && confirmPassword?.dirty;
  }

  get passwordIsInvalid() {
    const passwords = this.userForm.get('passwords');
    const password = passwords?.get('password');
    return password?.invalid && password.dirty && password.touched;
  }

  onSubmit() {
    if (this.userForm.invalid) {
      return;
    }
    this.isLoading = true;

    this.authService.signup(this.userForm.value).subscribe({
      next: (res) => {
        const userId = this.authService.getUserId();
        if (!userId) {
          this.errorMessage = 'Something went wrong, please try again.';
          return;
        }

        this.dashboardService.createDashboard(userId).subscribe({
          next: () => {
            setTimeout(() => {
              this.route.navigate(['/']);
            }, 1000);
          },
          error: () => {
            this.isLoading = false;
            this.errorMessage = 'Failed to create dashboard. Try again.';
          },
        });
      },
      complete: () => {
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        if (err.message === 'EMAIL_EXISTS') {
          this.errorMessage = 'This email already exists!';
        } else {
          this.errorMessage = 'An error occurred. Please try again later.';
        }
      },
    });
  }
}
