import { Component, inject } from '@angular/core';
import { PageContainer } from '../../../shared/components/page-container/page-container';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth-service';
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [PageContainer, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  isLoading = false;
  errorMessage = '';
  loginForm!: FormGroup;
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  constructor() {
    this.createForm();
  }

  createForm() {
    this.loginForm = this.fb.group({
      email: this.fb.control('', {
        validators: [Validators.required, Validators.email],
      }),
      password: this.fb.control('', {
        validators: [Validators.required, Validators.minLength(6)],
      }),
    });
  }

  get loginFormIsInvalid() {
    const form = this.loginForm;
    return form.invalid && form.dirty;
  }
  get emailIsInvalid() {
    const email = this.loginForm.get('email');
    return email?.touched && email?.errors;
  }
  get passwordIsInvalid() {
    const password = this.loginForm.get('password');
    return password?.touched && password?.errors;
  }
  get loginIsInvalid() {
    const form = this.loginForm;
    return form.dirty && form.touched;
  }
  onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }
    this.isLoading = true;

    this.authService.login(this.loginForm.value.email, this.loginForm.value.password).subscribe({
      next: (value) => {
        this.isLoading = false;
        console.log(value);
      },
      complete: () => {
        this.isLoading = false;

        this.router.navigate(['./']);
      },
      error: (error) => {
        this.isLoading = false;
        if (error.message === 'INVALID_CREDENTIALS') {
          this.errorMessage = 'Invalid email or password';
        } else {
          this.errorMessage = 'Login failed. Please try again later.';
        }

        setTimeout(() => (this.errorMessage = ''), 2000);
      },
    });
  }
}
