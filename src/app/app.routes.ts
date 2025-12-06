import { Routes } from '@angular/router';
import { DealsComponent } from './components/deals/deals.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { TrackProductComponent } from './components/track-product/track-product.component';

export const routes: Routes = [
  { path: '', component: DealsComponent },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'track', component: TrackProductComponent },
  { path: '**', redirectTo: '' }
];
