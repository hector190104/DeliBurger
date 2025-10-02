import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndexComponent } from './componentes/index/index.component';
import { FooterComponent } from './componentes/footer/footer.component';
import { NavbarComponent } from './componentes/navbar/navbar.component';
import { MenuComponent } from './componentes/menu/menu.component';
import { LugarComponent } from './componentes/lugar/lugar.component';
import { LoginComponent } from './componentes/login/login.component';
import { RegistroComponent } from './componentes/registro/registro.component';
import { PedidoComponent } from './componentes/pedido/pedido.component';
import { PagoComponent } from './componentes/pago/pago.component';
import { PerfilComponent } from './componentes/perfil/perfil.component';
import { AuthGuard } from './guards/auth.guard';
// import { RegisterComponent } from './componentes/register/register.component';

const routes: Routes = [
  {
    path: 'index',
    component: IndexComponent
  },
  {
    path: 'menu',
    component: MenuComponent
  },
  {
    path: 'footer',
    component: FooterComponent
  },
  {
    path: 'navbar',
    component: NavbarComponent
  },
  {
    path: 'lugar',
    component: LugarComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'registrar',
    component: RegistroComponent
  },
  {
    path: 'pedido',
    component: PedidoComponent
  },
  {
    path: 'pago',
    component: PagoComponent
  },
  {
     path: 'perfil',
     component: PerfilComponent,
     canActivate: [AuthGuard]
  },
  {
    path:'',
    redirectTo:'index',
    pathMatch:'full'
  },
  {
    path:'**',
    redirectTo:'index',
    pathMatch:'full'
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { anchorScrolling: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
