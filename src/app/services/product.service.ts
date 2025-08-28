import { Injectable } from '@angular/core';
import { Product } from '../types/Product';
import { Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://fakestoreapi.com/products';
  private products: Product[] = [];

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]> {
    if (this.products.length) {
      return of(this.products); // retorna do cache
    }

    return this.http.get<any[]>(this.apiUrl).pipe(
      map(products => products.map(p => ({
        id: p.id.toString(),
        title: p.title,
        price: p.price,
        description: p.description,
        category: p.category,
        image: p.image
      } as Product))),
      tap(products => this.products = products) // armazena no cache
    );
  }

  getProductById(id: string): Observable<Product | undefined> {
    return of(this.products.find(p => p.id === id));
  }

  addProduct(product: Product): Observable<Product> {
    product.id = (Math.max(...this.products.map(p => +p.id), 0) + 1).toString();
    this.products.push(product);
    return of(product);
  }

  updateProduct(product: Product): Observable<Product | undefined> {
    const index = this.products.findIndex(p => p.id === product.id);
    if (index > -1) {
      this.products[index] = product;
      return of(product);
    }
    return of(undefined);
  }

  deleteProduct(id: string): Observable<boolean> {
    const index = this.products.findIndex(p => p.id === id);
    if (index > -1) {
      this.products.splice(index, 1);
      return of(true);
    }
    return of(false);
  }
}
