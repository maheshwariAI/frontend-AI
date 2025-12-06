import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  template: `
    <div class="min-h-screen bg-white flex flex-col">
      <!-- Header -->
      <header class="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200">
        <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center">
              <a routerLink="/" class="flex items-center gap-3 group">
                <span class="text-3xl">🇮🇳</span>
                <div>
                  <h1 class="text-2xl font-black text-indigo-600 group-hover:text-indigo-700 transition-colors">IndiaDeals.in</h1>
                  <p class="text-xs text-gray-500 font-bold">Best Prices Guaranteed</p>
                </div>
              </a>
            </div>
            <div class="flex gap-4">
              <a routerLink="/" class="px-4 py-2 rounded-lg text-gray-700 font-bold hover:bg-gray-100 transition-colors">
                🔥 Deals
              </a>
              <a routerLink="/track" class="px-6 py-2 rounded-lg text-white bg-gradient-to-r from-indigo-600 to-indigo-700 font-bold hover:shadow-lg transition-all active:scale-95">
                ➕ Track Product
              </a>
            </div>
          </div>
        </nav>
      </header>

      <!-- Main Content -->
      <main class="flex-1">
        <router-outlet></router-outlet>
      </main>

      <!-- Footer -->
      <footer class="bg-gradient-to-r from-gray-900 to-gray-800 text-white mt-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div class="grid grid-cols-4 gap-8 mb-8">
            <div>
              <h3 class="font-bold text-lg mb-3">🛍️ Sites</h3>
              <ul class="space-y-2 text-sm text-gray-300">
                <li class="hover:text-white cursor-pointer">Amazon</li>
                <li class="hover:text-white cursor-pointer">Flipkart</li>
                <li class="hover:text-white cursor-pointer">Myntra</li>
                <li class="hover:text-white cursor-pointer">Ajio</li>
              </ul>
            </div>
            <div>
              <h3 class="font-bold text-lg mb-3">📂 Categories</h3>
              <ul class="space-y-2 text-sm text-gray-300">
                <li class="hover:text-white cursor-pointer">Electronics</li>
                <li class="hover:text-white cursor-pointer">Mobiles</li>
                <li class="hover:text-white cursor-pointer">Fashion</li>
                <li class="hover:text-white cursor-pointer">Footwear</li>
              </ul>
            </div>
            <div>
              <h3 class="font-bold text-lg mb-3">🔗 Links</h3>
              <ul class="space-y-2 text-sm text-gray-300">
                <li class="hover:text-white cursor-pointer">About Us</li>
                <li class="hover:text-white cursor-pointer">Contact</li>
                <li class="hover:text-white cursor-pointer">Privacy</li>
                <li class="hover:text-white cursor-pointer">Terms</li>
              </ul>
            </div>
            <div>
              <h3 class="font-bold text-lg mb-3">📱 Follow</h3>
              <ul class="space-y-2 text-sm text-gray-300">
                <li class="hover:text-white cursor-pointer">Twitter</li>
                <li class="hover:text-white cursor-pointer">Instagram</li>
                <li class="hover:text-white cursor-pointer">Facebook</li>
                <li class="hover:text-white cursor-pointer">YouTube</li>
              </ul>
            </div>
          </div>
          <div class="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
            <p class="mb-2">💚 <strong>IndiaDeals.in</strong> - Find the best prices across Amazon, Flipkart, Myntra & Ajio</p>
            <p>© 2025 IndiaDeals.in. All rights reserved. | Made with ❤️ for Indian shoppers</p>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: []
})
export class AppComponent {
  title = 'IndiaDeals.in';
}
