import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { loadStripe } from '@stripe/stripe-js';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-pago',
  templateUrl: './pago.component.html',
  styleUrls: ['./pago.component.css']
})
export class PagoComponent implements OnInit {
  orderDetails: any;
  selectedPaymentMethod: string | null = null;
  private stripePromise = loadStripe('pk_test_51Pl5GG15TFOzmRKGmpTHcvw0fkJZvRf4qvaXHTJIkE6kw4eduhEirULCX0UJq1rhKHIS9dSAmg0IA1KXaAeScb2600mQSNBg4z'); // Reemplaza con tu clave pública de Stripe

  constructor(private router: Router, private orderService: OrderService) { }

  ngOnInit(): void {
    this.orderDetails = this.orderService.getOrderDetails();
  }

  goBack() {
    this.router.navigate(['/pedido']);
  }

  selectPaymentMethod(method: string) {
    this.selectedPaymentMethod = method;
    alert(`Has seleccionado el método de pago: ${method}`);
  }

  async pay() {
    if (!this.selectedPaymentMethod) {
      alert('Por favor, selecciona un método de pago.');
      return;
    }

    const stripe = await this.stripePromise;
    if (!stripe) {
      console.error('No se pudo cargar Stripe');
      return;
    }

    // Llama al servicio para crear una sesión de pago
    this.orderService.createCheckoutSession(this.orderDetails).subscribe({
      next: (response) => {
        const { sessionId } = response;

        if (!sessionId) {
          console.error('No se recibió un sessionId válido');
          return;
        }

        stripe.redirectToCheckout({ sessionId }).then((result) => {
          if (result.error) {
            console.error('Error al redirigir al checkout:', result.error.message);
          }
        });
      },
      error: (err) => {
        console.error('Error al crear la sesión de pago:', err);
      }
    });
  }
}
