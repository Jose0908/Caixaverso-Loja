import { Component, OnInit } from '@angular/core';
import { Product } from '../../types/Product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];

  selectedCategory = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;

  constructor(private productService: ProductService) { }

  ngOnInit() {
    this.productService.getProducts().subscribe(products => {
      this.products = products;
      this.filteredProducts = products;
      this.categories = Array.from(new Set(products.map(p => p.category).filter((category): category is string => category !== undefined)));
    });
  }

  onCategoryChangeEvent(event: Event) {
    const value = (event.target as HTMLSelectElement)?.value || '';
    this.onCategoryChange(value);
  }

  onMinPriceChangeEvent(event: Event) {
    const value = (event.target as HTMLInputElement)?.value || '';
    this.onMinPriceChange(value);
  }

  onMaxPriceChangeEvent(event: Event) {
    const value = (event.target as HTMLInputElement)?.value || '';
    this.onMaxPriceChange(value);
  }

  onCategoryChange(value: string) {
    this.selectedCategory = value;
    this.applyFilters();
  }

  onMinPriceChange(value: string) {
    this.minPrice = value ? parseFloat(value) : null;
    this.applyFilters();
  }

  onMaxPriceChange(value: string) {
    this.maxPrice = value ? parseFloat(value) : null;
    this.applyFilters();
  }

  applyFilters() {
    this.filteredProducts = this.products.filter(p => {
      return (!this.selectedCategory || p.category === this.selectedCategory)
        && (!this.minPrice || p.price >= this.minPrice)
        && (!this.maxPrice || p.price <= this.maxPrice);
    });
  }
}
