import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  protected readonly leftBikeIndex = signal(0);
  protected readonly rightBikeIndex = signal(1);

  protected readonly bikeImages = [
    '/images/productspage/image-9.png',
    '/images/productspage/image-10.png',
  ];

  protected readonly leftColorIndex = signal(0);
  protected readonly rightColorIndex = signal(0);

  protected readonly explorePage = signal(0);
  protected readonly cityTab = signal<'women' | 'men'>('women');

  toggleLeftBike() {
    this.leftBikeIndex.update(i => (i === 0 ? 1 : 0));
  }

  toggleRightBike() {
    this.rightBikeIndex.update(i => (i === 0 ? 1 : 0));
  }

  selectLeftColor(index: number) {
    this.leftColorIndex.set(index);
  }

  selectRightColor(index: number) {
    this.rightColorIndex.set(index);
  }

  prevExplore() {
    this.explorePage.set(0);
  }

  nextExplore() {
    this.explorePage.set(1);
  }

  selectCityTab(tab: 'women' | 'men') {
    this.cityTab.set(tab);
  }
}