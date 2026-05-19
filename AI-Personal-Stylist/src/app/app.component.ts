import { Component } from '@angular/core';
import { UploadComponent } from './user-inputs/upload.component';
import { CommonModule } from '@angular/common';
import { PreferencesComponent } from './user-inputs/preferences.component';
import { ResultsComponent } from './output/results.component';
import { Preferences } from './interfaces/InputFields';
import { GenerateOutfitTypes } from './enums/GenerateOutfitTypes';
import { Outfit } from './interfaces/Outfit';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    UploadComponent,
    PreferencesComponent,
    ResultsComponent
  ],
  template: `
    <div class="app">
      <header>
        <div class="header-inner">
          <div class="header-logo">✦</div>
          <span class="header-title">Outfit AI</span>
        </div>
      </header>
      <app-upload
        (imageSelected)="onImageSelected($event)"
        (optionSelected)="onOptionSelected($event)">
      </app-upload>
      <app-preferences
        *ngIf="selectedOption != -1"
        (preferencesChange)="onPreferencesChange($event)"
        (validChange)="onValidChange($event)">
      </app-preferences>
      <app-results *ngIf="outfits.length > 0" [outfits]="outfits"></app-results>
      <button
        class="cta"
        (click)="generate()"
        [disabled]="!isFormValid">
        {{ generateButtonText() }}
      </button>
    </div>
  `,
  styles: [`
    .app {
      margin: 0;
      font-family: -apple-system, 'SF Pro Text', 'Helvetica Neue', sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      background: #f2f5f8;
      min-height: 100dvh;
      width: 100%;
      padding-bottom: 80px;
    }

    header {
      width: 100%;
      padding: 0 20px;
      height: 56px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #114AB1;
      border-bottom: 1px solid #dce7ef;
      position: sticky;
      top: 0;
      z-index: 10;
    }

    .header-inner {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .header-logo {
      color: #E4580B;
      font-size: 20px;
      line-height: 1;
    }

    .header-title {
      font-size: 16px;
      font-weight: 700;
      color: white;
      letter-spacing: -0.02em;
    }

    .cta {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 16px 20px;
      font-size: 15px;
      font-weight: 600;
      background: #114AB1;
      color: white;
      border: none;
      cursor: pointer;
      width: 100%;
      z-index: 100;
      letter-spacing: -0.01em;
      transition: background 0.18s ease;
    }

    .cta:not(:disabled):hover {
      background: #0d3d96;
    }

    .cta:disabled {
      background: #6793AC;
      cursor: not-allowed;
      opacity: 0.6;
    }
  `]
})
export class AppComponent {
  selectedOption: GenerateOutfitTypes | -1 = -1;
  image: File[] = [];
  outfits: Outfit[] = [];
  isFormValid = false;
  preferencesValid = false;
  numberOfGenerations = 0;
  preferences: Preferences = {
    styleGoal: '',
    occasion: '',
    season: '',
    fit: '',
    fabricType: '',
    height: '',
    build: '',
    gender: ''
  };
  newOutfits = [
    {
      title: 'Casual Summer Minimalist',
      upper: [
        { name: 'White Linen Shirt', link: 'https://example.com/white-linen-shirt' }
      ],
      lower: [
        { name: 'Beige Chino Shorts', link: 'https://example.com/beige-chino-shorts' }
      ],
      accessories: [
        { name: 'Brown Leather Sandals', link: 'https://example.com/leather-sandals' },
        { name: 'Classic Sunglasses', link: 'https://example.com/sunglasses' }
      ],
      description: 'A light and breathable outfit perfect for warm summer days with a clean minimalist aesthetic.',
      cost: '£75'
    },
    {
      title: 'Smart Casual Evening',
      upper: [
        { name: 'Slim Fit Oxford Shirt', link: 'https://example.com/oxford-shirt' },
        { name: 'Navy Blazer', link: 'https://example.com/navy-blazer' }
      ],
      lower: [
        { name: 'Dark Slim Jeans', link: 'https://example.com/dark-jeans' }
      ],
      accessories: [
        { name: 'Leather Watch', link: 'https://example.com/watch' },
        { name: 'Brown Derby Shoes', link: 'https://example.com/derby-shoes' }
      ],
      description: 'A polished yet relaxed look ideal for dinners or evening social events.',
      cost: '£180'
    },
    {
      title: 'Athleisure Comfort',
      upper: [
        { name: 'Oversized Hoodie', link: 'https://example.com/hoodie' }
      ],
      lower: [
        { name: 'Jogger Sweatpants', link: 'https://example.com/joggers' }
      ],
      accessories: [
        { name: 'Running Sneakers', link: 'https://example.com/sneakers' },
        { name: 'Baseball Cap', link: 'https://example.com/cap' }
      ],
      description: 'A comfortable and stylish athleisure outfit for casual outings or relaxed days.',
      cost: '£95'
    }
  ];
  
  onOptionSelected(option: GenerateOutfitTypes) {
    this.selectedOption = option;
    this.checkFormValidity();
  }

  onImageSelected(files: File[]) {
    this.image = files;
    this.checkFormValidity();
  }

  onPreferencesChange(prefs: Preferences) {
    this.preferences = prefs;
  }

  onValidChange(valid: boolean) {
    this.preferencesValid = valid;
    this.checkFormValidity();
  }

  checkFormValidity() {
    this.isFormValid =
      this.preferencesValid &&
      this.image.length > 0;
  }

  generateButtonText() {
    return this.numberOfGenerations === 0 ? 'Generate Outfits ✨' : 'Regenerate Outfits ✨';
  }

  generate() {
    if (!this.isFormValid) return;
  
    setTimeout(() => {
      this.numberOfGenerations++;
      this.outfits = this.newOutfits;
    }, 500);
  }
}