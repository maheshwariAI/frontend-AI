import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, PriceHistory, ShortLinkResponse, TrackProductRequest, DealFilters } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class DealsService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) { }

  getDeals(filters?: DealFilters): Observable<Product[]> {
    let params = new HttpParams();
    
    if (filters?.site && filters.site !== 'all') {
      params = params.set('site', filters.site);
    }
    if (filters?.min_drop !== undefined) {
      params = params.set('min_drop', filters.min_drop.toString());
    }
    if (filters?.category && filters.category !== 'all') {
      params = params.set('category', filters.category);
    }

    return this.http.get<Product[]>(`${this.apiUrl}/deals`, { params });
  }

  getProduct(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
  }

  getPriceHistory(id: string): Observable<PriceHistory[]> {
    return this.http.get<PriceHistory[]>(`${this.apiUrl}/products/${id}/history`);
  }

  trackProduct(request: TrackProductRequest): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/products/track`, request);
  }

  createShortLink(targetUrl: string): Observable<ShortLinkResponse> {
    return this.http.post<ShortLinkResponse>(`${this.apiUrl}/short-links`, { target_url: targetUrl });
  }

  getCategories(): Observable<{ categories: string[] }> {
    return this.http.get<{ categories: string[] }>(`${this.apiUrl}/categories`);
  }

  getStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stats`);
  }

  refreshDeals(): Observable<any> {
    return this.http.post(`${this.apiUrl}/refresh-deals`, {});
  }
}
