import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { DealsService } from '../../services/deals.service';

@Component({
  selector: 'app-deal-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './deal-card.component.html',
  styleUrls: ['./deal-card.component.scss']
})
export class DealCardComponent {
  @Input() product!: Product;
  shortLink: string | null = null;
  copied = false;

  constructor(private dealsService: DealsService) {}

  getImageUrl(imageUrl: string): string {
    // Use image proxy to bypass CORS issues. For Ajio assets include the product page as `source` to allow fallback scraping.
    let proxy = `http://localhost:8000/api/image-proxy?url=${encodeURIComponent(imageUrl)}`;
    if (this.product && this.product.site && this.product.site.toLowerCase() === 'ajio') {
      proxy += `&source=${encodeURIComponent(this.product.url)}`;
    }
    return proxy;
  }

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop';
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

  formatReviews(count: number): string {
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'K';
    }
    return count.toString();
  }

  copyShortLink() {
    if (this.shortLink) {
      navigator.clipboard.writeText(this.shortLink);
      this.copied = true;
      setTimeout(() => this.copied = false, 2000);
    } else {
      this.generateShortLink();
    }
  }

  generateShortLink() {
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
