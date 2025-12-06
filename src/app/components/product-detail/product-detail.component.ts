import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DealsService } from '../../services/deals.service';
import { Product, PriceHistory } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  priceHistory: PriceHistory[] = [];
  loading = true;
  shortLink: string | null = null;
  copied = false;

  constructor(
    private route: ActivatedRoute,
    private dealsService: DealsService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(id);
      this.loadPriceHistory(id);
    }
  }

  loadProduct(id: string) {
    this.dealsService.getProduct(id).subscribe({
      next: (data) => {
        this.product = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading product:', error);
        this.loading = false;
      }
    });
  }

  loadPriceHistory(id: string) {
    this.dealsService.getPriceHistory(id).subscribe({
      next: (data) => {
        this.priceHistory = data;
      },
      error: (error) => console.error('Error loading price history:', error)
    });
  }

  getSiteBadgeColor(site: string): string {
    const colors: { [key: string]: string } = {
      amazon: 'bg-orange-100 text-orange-800',
      flipkart: 'bg-blue-100 text-blue-800',
      myntra: 'bg-pink-100 text-pink-800',
      ajio: 'bg-purple-100 text-purple-800'
    };
    return colors[site.toLowerCase()] || 'bg-gray-100 text-gray-800';
  }

  formatPrice(price: number): string {
    return '₹' + price.toLocaleString('en-IN');
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  }

  formatReviews(count: number): string {
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'K';
    }
    return count.toString();
  }

  getImageUrl(imageUrl: string): string {
    let proxy = `http://localhost:8000/api/image-proxy?url=${encodeURIComponent(imageUrl)}`;
    if (this.product && this.product.site && this.product.site.toLowerCase() === 'ajio') {
      proxy += `&source=${encodeURIComponent(this.product.url)}`;
    }
    return proxy;
  }

  getLowestPrice(): number {
    if (this.priceHistory.length === 0) return 0;
    return Math.min(...this.priceHistory.map(h => h.price));
  }

  getHighestPrice(): number {
    if (this.priceHistory.length === 0) return 0;
    return Math.max(...this.priceHistory.map(h => h.price));
  }

  copyShortLink() {
    if (!this.product) return;

    if (this.shortLink) {
      navigator.clipboard.writeText(this.shortLink);
      this.copied = true;
      setTimeout(() => this.copied = false, 2000);
    } else {
      this.dealsService.createShortLink(this.product.url).subscribe({
        next: (response) => {
          this.shortLink = response.short_url;
          navigator.clipboard.writeText(response.short_url);
          this.copied = true;
          setTimeout(() => this.copied = false, 2000);
        },
        error: (error) => console.error('Error creating short link:', error)
      });
    }
  }
}
