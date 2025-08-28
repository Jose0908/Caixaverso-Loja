import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';


@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
  standalone: false,
})
export class CartComponent implements OnInit {
  cartProducts: CartItem[] = [];

  constructor(private router: Router, private cartService: CartService) { }

  ngOnInit() {
    this.loadCart();
    this.cartService.cartItemCount$.subscribe(() => {
      this.loadCart();
    });
  }

  loadCart() {
    this.cartProducts = this.cartService.getCart();
  }

  removeFromCart(productId: string) {
    const confirmRemove = window.confirm("Tem certeza que deseja remover?");
    if (confirmRemove) {
      this.cartService.removeFromCart(productId);
    }
  }

  increaseQuantity(productId: string) {
    const item = this.cartProducts.find(p => p.id === productId);
    if (item) {
      this.cartService.updateQuantity(productId, item.quantity + 1);
    }
  }

  decreaseQuantity(productId: string) {
    const item = this.cartProducts.find(p => p.id === productId);
    if (item && item.quantity > 1) {
      this.cartService.updateQuantity(productId, item.quantity - 1);
    } else if (item) {
      this.removeFromCart(productId);
    }
  }

  getTotal(): number {
    return this.cartProducts.reduce((total, p) => total + p.price * p.quantity, 0);
  }

  clearCart() {
    const confirmClear = window.confirm("Tem certeza que deseja limpar o carrinho?");
    if (confirmClear) {
      this.cartService.clearCart();
    }
  }

  checkout() {
    const confirmBuy = window.confirm("Tem certeza que deseja finalizar a compra?");
    if (confirmBuy) {
      window.alert("Compra finalizada com sucesso!");
      this.cartService.clearCart();
      this.router.navigate(['/']);
    }
  }
}
