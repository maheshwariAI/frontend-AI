import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DealsService } from '../../services/deals.service';

@Component({
  selector: 'app-track-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './track-product.component.html',
  styleUrls: ['./track-product.component.scss']
})
export class TrackProductComponent {
  productUrl = '';
  selectedSite = 'amazon';
  loading = false;
  error = '';
  success = false;

  sites = [
    { value: 'amazon', label: 'Amazon', icon: '🟠' },
    { value: 'flipkart', label: 'Flipkart', icon: '🔵' },
    { value: 'myntra', label: 'Myntra', icon: '🟣' },
    { value: 'ajio', label: 'Ajio', icon: '🟣' }
  ];

  constructor(
    private dealsService: DealsService,
    private router: Router
  ) {}

  trackProduct() {
    if (!this.productUrl.trim()) {
      this.error = 'Please enter a product URL';
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = false;

    this.dealsService.trackProduct({
      url: this.productUrl,
      site: this.selectedSite
    }).subscribe({
      next: (product) => {
        this.loading = false;
        this.success = true;
        setTimeout(() => {
          this.router.navigate(['/product', product.id]);
        }, 1500);
      },
      error: (error) => {
        this.loading = false;
        this.error = 'Failed to track product. Please try again.';
        console.error('Error tracking product:', error);
      }
    });
  }

  clearForm() {
    this.productUrl = '';
    this.selectedSite = 'amazon';
    this.error = '';
    this.success = false;
  }
}
