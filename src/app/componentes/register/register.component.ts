// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { NuevosService } from 'src/app/services/nuevos.service';

// @Component({
//   selector: 'app-register',
//   templateUrl: './register.component.html',
//   styleUrls: ['./register.component.css']
// })
// export class RegisterComponent implements OnInit {
//   registerForm: FormGroup;

//   constructor (private fb: FormBuilder, private nuevosService: NuevosService) {
//     this.registerForm = this.fb.group({
//       username: ['', [Validators.required]],
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(16)]],
//     })
//     }

//   ngOnInit(): void {}

//   onSubmit(): void {
//     if (this.registerForm.valid) {
//       this.nuevosService.registrarUsuario(this.registerForm.value).subscribe(
//         response => {
//           console.log('Usuario registro exitosamente', response);
//         },
//         error => {
//           console.log('Error al registrar usuario', error);
//         }
//       );
//     }
//   }

// }
