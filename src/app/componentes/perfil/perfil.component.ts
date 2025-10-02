import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {
  perfilForm: FormGroup;
  usuario: any;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.perfilForm = this.fb.group({
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      number: ['', [Validators.pattern(/^(\+?\d{1,3}|\d{1,4})?\d{7,10}$/)]]
    });
  }

  ngOnInit(): void {
    this.usuario = this.authService.getCurrentUser();
    if (this.usuario) {
      this.perfilForm.patchValue(this.usuario);
    }
  }

  onSubmit(): void {
    if (this.perfilForm.valid) {
      const userId = Number(this.usuario.id);
      this.authService.updateUser(userId, this.perfilForm.value).subscribe({
        next: () => {
          alert('Perfil actualizado exitosamente');
        },
        error: error => {
          console.error('Error actualizando el perfil', error);
        }
      });
    }
  }

  eliminarCuenta(): void {
    if (confirm('¿Estás seguro de que deseas eliminar tu cuenta?')) {
      const userId = Number(this.usuario.id);
      this.authService.deleteUser(userId).subscribe({
        next: () => {
          this.authService.logout();
          this.router.navigate(['/']);
        },
        error: error => {
          console.error('Error eliminando la cuenta', error);
        }
      });
    }
  }
}
