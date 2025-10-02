import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private orderDetails: any;
  private apiUrl: string = 'http://localhost:8080/api'; // URL de la API directamente en el servicio

  constructor(private http: HttpClient) { }

  setOrderDetails(order: any) {
    this.orderDetails = order;
  }

  getOrderDetails() {
    return this.orderDetails;
  }

  // Método para crear una sesión de pago con Stripe
  createCheckoutSession(orderDetails: any): Observable<{ sessionId: string }> {
    return this.http.post<{ sessionId: string }>(`${this.apiUrl}/create-checkout-session`, orderDetails);
  }
}
