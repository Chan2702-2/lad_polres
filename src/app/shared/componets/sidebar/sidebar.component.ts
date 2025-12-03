import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  pendataanOpen = false;
  activeMenu: string | null = null;
  blinkingMenu: string | null = null;

  constructor(private router: Router) {
    // Open pendataan menu when navigating to pendataan
    this.router.events.subscribe(() => {
      if (this.router.url.includes('/pendataan')) {
        this.pendataanOpen = true;
      }
    });
  }

  onMenuClick(menuName: string) {
    // Jika menu yang diklik bukan menu anak (status), tutup submenu
    if (menuName !== 'status') {
      this.pendataanOpen = false;
    }
    
    this.activeMenu = menuName;
    this.blinkingMenu = menuName;
    setTimeout(() => {
      this.blinkingMenu = null;
    }, 600);
  }

  onDashboardClick() {
    this.onMenuClick('dashboard');
  }

  // Toggle Pendataan menu (hanya untuk header Pendataan)
  onPendataanClick() {
    this.pendataanOpen = !this.pendataanOpen;
    this.activeMenu = 'pendataan';
    this.blinkingMenu = 'pendataan';
    setTimeout(() => {
      this.blinkingMenu = null;
    }, 600);
  }

  // Klik submenu Status - tetap buka Pendataan, highlight Status
  onStatusClick() {
    this.activeMenu = 'status';
    this.blinkingMenu = 'status';
    setTimeout(() => {
      this.blinkingMenu = null;
    }, 600);
    // Pendataan tetap terbuka
    this.pendataanOpen = true;
  }
}
