import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RegistroService } from 'src/app/services/registro.service';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent implements OnInit {
  registroForm: FormGroup;

  constructor(private fb: FormBuilder, private registroService: RegistroService, private router: Router) {
    this.registroForm = this.fb.group({
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email, this.gmailValidator()]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(16)]],
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.registroForm.valid) {
      this.registroService.registrarUsuario(this.registroForm.value).subscribe(
        response => {
          alert('Usuario registrado correctamente');
          this.router.navigate(['/login']);
        },
        error => {
          console.error('Error registrando el usuario', error);
        }
      );
    }
  }

  gmailValidator() {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const email = control.value;
      const valid = email && email.endsWith('@gmail.com');
      return valid ? null : { gmail: true };
    };
  }
}
