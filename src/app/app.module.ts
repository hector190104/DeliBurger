import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ComponentesComponent } from './componentes/componentes.component';
import { FooterComponent } from './componentes/footer/footer.component';
import { NavbarComponent } from './componentes/navbar/navbar.component';
import { IndexComponent } from './componentes/index/index.component';
import { MenuComponent } from './componentes/menu/menu.component';
import { RouterModule } from '@angular/router';
import { LugarComponent } from './componentes/lugar/lugar.component';
import { LoginComponent } from './componentes/login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RegistroComponent } from './componentes/registro/registro.component';
import { PedidoComponent } from './componentes/pedido/pedido.component';
import { PagoComponent } from './componentes/pago/pago.component';
import { HTTP_INTERCEPTORS, HttpClient, HttpClientModule } from '@angular/common/http';
import { NotificacionComponent } from './componentes/notificacion/notificacion.component';
import { PerfilComponent } from './componentes/perfil/perfil.component';
import { JwtInterceptor } from './interceptors/jwt.interceptor';
// import { RegisterComponent } from './componentes/register/register.component';

@NgModule({
  declarations: [
    AppComponent,
    ComponentesComponent,
    FooterComponent,
    NavbarComponent,
    IndexComponent,
    MenuComponent,
    LugarComponent,
    LoginComponent,
    PedidoComponent,
    PagoComponent,
    RegistroComponent,
    NotificacionComponent,
    PerfilComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
