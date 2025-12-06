import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DealsService } from '../../services/deals.service';
import { Product } from '../../models/product.model';
import { DealCardComponent } from '../deal-card/deal-card.component';

@Component({
  selector: 'app-deals',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, DealCardComponent],
  templateUrl: './deals.component.html',
  styleUrls: ['./deals.component.scss']
})
export class DealsComponent implements OnInit, OnDestroy {
  deals: Product[] = [];
  filteredDeals: Product[] = [];
  loading = true;
  autoRefreshEnabled = true;
  refreshInterval: any;
  nextRefreshIn = 180; // 3 minutes in seconds
  countdownInterval: any;
  
  // Filters
  selectedSite = 'all';
  minDrop = 10;
  selectedCategory = 'all';
  categories: string[] = [];
  
  sites = [
    { value: 'all', label: 'All Sites', color: 'gray' },
    { value: 'amazon', label: 'Amazon', color: 'orange' },
    { value: 'flipkart', label: 'Flipkart', color: 'blue' },
    { value: 'myntra', label: 'Myntra', color: 'pink' },
    { value: 'ajio', label: 'Ajio', color: 'purple' }
  ];

  constructor(private dealsService: DealsService) {}

  ngOnInit() {
    this.loadCategories();
    this.loadDeals();
    this.startAutoRefresh();
  }

  ngOnDestroy() {
    this.stopAutoRefresh();
  }

  startAutoRefresh() {
    if (!this.autoRefreshEnabled) return;
    
    // Refresh deals every 3 minutes
    this.refreshInterval = setInterval(() => {
      this.refreshDeals();
    }, 180000); // 3 minutes

    // Countdown timer
    this.countdownInterval = setInterval(() => {
      this.nextRefreshIn--;
      if (this.nextRefreshIn <= 0) {
        this.nextRefreshIn = 180;
      }
    }, 1000);
  }

  stopAutoRefresh() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }

  toggleAutoRefresh() {
    this.autoRefreshEnabled = !this.autoRefreshEnabled;
    if (this.autoRefreshEnabled) {
      this.startAutoRefresh();
    } else {
      this.stopAutoRefresh();
    }
  }

  refreshDeals() {
    this.dealsService.refreshDeals().subscribe({
      next: () => {
        this.loadDeals();
        this.nextRefreshIn = 180;
      },
      error: (error: any) => console.error('Error refreshing deals:', error)
    });
  }

  manualRefresh() {
    this.loading = true;
    this.refreshDeals();
  }

  formatCountdown(): string {
    const minutes = Math.floor(this.nextRefreshIn / 60);
    const seconds = this.nextRefreshIn % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  loadCategories() {
    this.dealsService.getCategories().subscribe({
      next: (data) => {
        this.categories = ['all', ...data.categories];
      },
      error: (error) => console.error('Error loading categories:', error)
    });
  }

  loadDeals() {
    this.loading = true;
    this.dealsService.getDeals({
      site: this.selectedSite,
      min_drop: this.minDrop,
      category: this.selectedCategory
    }).subscribe({
      next: (data) => {
        this.deals = data;
        this.filteredDeals = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading deals:', error);
        this.loading = false;
      }
    });
  }

  onFilterChange() {
    this.loadDeals();
  }

  getSiteColor(site: string): string {
    const siteInfo = this.sites.find(s => s.value === site);
    return siteInfo?.color || 'gray';
  }
}
