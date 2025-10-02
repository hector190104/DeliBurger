import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  errorMessage: string | null = null;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(16)]]
    });
  }

  ngOnInit(): void { }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: (success) => {
          if (success) {
            this.router.navigate(['/index']);
          } else {
            this.errorMessage = 'Correo o contraseña incorrectos';
          }
        },
        error: (err) => {
          this.errorMessage = 'Error en el servidor';
        }
      });
    }
  }

  // showNotification(message: string) {
  //   this.notificationMessage = message;
  //   setTimeout(() => this.notificationMessage = null, 3000);
  // }
}
