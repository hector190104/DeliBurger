import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  currentFragment: string = '';

  constructor(private router: Router) {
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
  }

}
