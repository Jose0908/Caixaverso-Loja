import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.css'], 
  standalone: false,
})
export class NavBarComponent {
  cartItemCount = 0;
  isLoggedIn = false;
  userName = '';
  userEmail = '';
  showUserModal = false;
  isAdmin = false;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
  ) { }

  ngOnInit() {
    this.cartService.cartItemCount$.subscribe(count => {
      this.cartItemCount = count;
    });

    this.authService.getAuthState().subscribe(state => {
      this.isLoggedIn = state.isLoggedIn;
      this.userName = state.username;
      this.userEmail = state.email;
      this.isAdmin = state.isAdmin;
    });
  }

  logout() {
    this.authService.logout();
  }

  toggleUserModal() {
    this.showUserModal = !this.showUserModal;
  }

}
