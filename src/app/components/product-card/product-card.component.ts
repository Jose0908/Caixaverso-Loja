import { Component, Input } from '@angular/core';
import { Product } from '../../types/Product';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor(private router: Router) { }

  goToProduct() {
    this.router.navigate(['/product', this.product.id]);
  }

}


