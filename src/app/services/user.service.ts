// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class UserService {

//   private apiUrl = 'http://localhost:8080/api/usuarios';

//   constructor(private http: HttpClient) { }

//   getUser(id: number): Observable<any> {
//     return this.http.get(`${this.apiUrl}/${id}`);
//   }

//   updateUser(id: number, userData: any): Observable<any> {
//     return this.http.put(`${this.apiUrl}/${id}`, userData);
//   }

//   deleteUser(id: number): Observable<any> {
//     return this.http.delete(`${this.apiUrl}/${id}`);
//   }

//   registerUser(usuario: any): Observable<any> {
//     return this.http.post(`${this.apiUrl}/registrar`, usuario);
//   }
// }
