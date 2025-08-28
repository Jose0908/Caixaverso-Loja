import { Component, OnInit } from '@angular/core';
import { Product } from '../../types/Product';
import { ProductService } from '../../services/product.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css'],
  standalone: false,
})
export class AdminComponent implements OnInit {
  products: Product[] = [];
  productForm!: FormGroup;
  editingProduct: Product | null = null;
  showForm = false;

  constructor(private productService: ProductService, private fb: FormBuilder, private cartService: CartService) { }

  ngOnInit() {
    this.loadProducts();
    this.productForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      price: [null, [Validators.required, Validators.min(0.01)]],
      image: ['', Validators.required],
      category: ['', Validators.required]
    });
  }

  loadProducts() {
    this.productService.getProducts().subscribe(products => this.products = products);
  }

  addProduct() {
    this.showForm = true;
    this.editingProduct = null;
    this.productForm.reset({ price: 0 });
  }

  editProduct(product: Product) {
    this.showForm = true;
    this.editingProduct = product;
    this.productForm.patchValue(product);
  }

  saveProduct() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const productData: Product = { ...this.editingProduct, ...this.productForm.value } as Product;

    if (this.editingProduct) {
      this.productService.updateProduct(productData).subscribe(() => {
        this.loadProducts();
        this.showForm = false;
        this.editingProduct = null;
      });
    } else {
      this.productService.addProduct(productData).subscribe(() => {
        this.loadProducts();
        this.showForm = false;
      });
    }

    this.productForm.reset({ price: 0 });
  }


  deleteProduct(id: string) {
    if (!confirm('Tem certeza que deseja deletar este produto?')) return;
    this.productService.deleteProduct(id).subscribe(() => this.loadProducts());
    this.cartService.removeFromCart(id);
  }

  cancel() {
    this.showForm = false;
    this.editingProduct = null;
  }

  openForm(product?: Product) {
    if (product) {
      this.editingProduct = product;
      this.productForm.patchValue(product);
    } else {
      this.editingProduct = null;
      this.productForm.reset({ price: 0 });
    }
    this.showForm = true;
  }
}
