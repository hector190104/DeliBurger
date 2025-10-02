import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';

interface MenuItem {
  name: string;
  description: string;
  price: number;
  image: string;
  quantity?: number;
}

@Component({
  selector: 'app-pedido',
  templateUrl: './pedido.component.html',
  styleUrls: ['./pedido.component.css']
})
export class PedidoComponent implements OnInit {
  currentFragment: string = '';
  todayDate!: string;
  timeToOrder: string = 'Aproximadamente 15 minutos';
  orderOption: string = 'Para comer en restaurante';
  orderOptions: string[] = ['Para comer en restaurante', 'Recoger en tienda'];
  cart: MenuItem[] = [];

  hamburguesas: MenuItem[] = [
    { name: 'BaconDeli', description: '85gr de res, 3 tiras de tocino crujiente, queso americano, cebolla morada, jitomate, pepinillos, lechuga y mayonesa.', price: 60, image: './assets/delibacon.png' },
    { name: 'Mexicana', description: '85gr de res, queso americano, mayonesa, pepinillos, cebolla morada, jitomate, lechuga, jalapeños y tocino acompañada de doritos nacho.', price: 80, image: './assets/delimexicana.png' }
  ];

  depollo: MenuItem[] = [
    { name: 'ChikenDeli', description: '180gr de pollo semicrujiente, queso americano, cebolla morada, jitomate, pepinillos, lechuga y mayonesa.', price: 65, image: './assets/clasica.png' },
  ];
  
  complementos: MenuItem[] = [
    { name: 'Boneless', description: 'Deliciosos boneless de diferentes salsas.', price: 130, image: './assets/boneless.png' },
    { name: 'Aros de cebolla', description: 'Aros de cebolla con sus aderezos.', price: 65, image: './assets/arosdecebolla.png' },
    { name: 'Dedos de queso', description: 'Delicosos dedos de queso acompañados de sus aderezos.', price: 65, image: './assets/dedosdequeso.png' }
  ];

  postres: MenuItem[] = [
    { name: 'Postre 1', description: 'Delicoso helado de chocolate.', price: 20, image: './assets/postre1_1.png' },
    { name: 'Postre 2', description: 'Delicioso pay de limón.', price: 20, image: './assets/postre2.png' },
    { name: 'Postre 3', description: 'Delicioso pay de queso.', price: 20, image: './assets/postre3.png' }
  ];

  bebidas: MenuItem[] = [
    { name: 'Refrescos de sabores', description: 'Refrescos de distintos sabores como, Coca Cola, Sprite, Fanta y Sidral Mundet', price: 25, image: './assets/bebida.png' },
    { name: 'Agua de horchata', description: 'Deliciosa agua fresca sabor horchata', price: 20, image: './assets/horchata.png' },
    { name: 'Agua de jamaica', description: 'Deliciosa agua fresca sabor jamaica', price: 20, image: './assets/jamaica.png' }
  ];

  constructor(private router: Router, private orderService: OrderService) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.currentFragment = this.router.url.split('#')[1];
      }
    });
  }

  isActive(fragment: string): boolean {
    return this.currentFragment === fragment;
  }

  ngOnInit() {
    this.currentFragment = this.router.url.split('#')[1];
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    this.todayDate = today.toLocaleDateString('es-ES', options);
  }

  addToCart(item: MenuItem) {
    const cartItem = this.cart.find(cartItem => cartItem.name === item.name);
    if (cartItem) {
      cartItem.quantity! += 1;
    } else {
      this.cart.push({ ...item, quantity: 1 });
    }
  }

  increaseQuantity(item: MenuItem) {
    item.quantity! += 1;
  }

  decreaseQuantity(item: MenuItem) {
    if (item.quantity! > 1) {
      item.quantity! -= 1;
    } else {
      this.cart = this.cart.filter(cartItem => cartItem.name !== item.name);
    }
  }

  getTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity!), 0);
  }

  goToPayment() {
    const orderDetails = {
      location: 'Córdoba Centro',
      time: new Date(),
      items: this.cart,
      total: this.getTotal()
    };
    this.orderService.setOrderDetails(orderDetails);
    this.router.navigate(['/pago']);
  }
}
