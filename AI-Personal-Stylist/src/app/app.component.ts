import { Component } from '@angular/core';
import { UploadComponent } from './user-inputs/upload.component';
import { CommonModule } from '@angular/common';
import { PreferencesComponent } from './user-inputs/preferences.component';
import { Preferences } from './interfaces/InputFields';
import { GenerateOutfitTypes } from './enums/GenerateOutfitTypes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    UploadComponent,
    PreferencesComponent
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
  `]
})
export class AppComponent {
  selectedOption: GenerateOutfitTypes | -1 = -1;
  image: File[] = [];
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
  preferencesValid = false;

  onOptionSelected(option: GenerateOutfitTypes) {
    this.selectedOption = option;
  }

  onImageSelected(files: File[]) {
    this.image = files;
  }

  onPreferencesChange(prefs: Preferences) {
    this.preferences = prefs;
  }

  onValidChange(valid: boolean) {
    this.preferencesValid = valid;
  }
}