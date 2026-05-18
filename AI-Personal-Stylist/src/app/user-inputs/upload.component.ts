import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GenerateOutfitTypes } from '../enums/GenerateOutfitTypes';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule],
template: `
  <div class="upload-component">
    <div class="guidance-block">
      <p class="guidance">Take a photo of clothing you want in your new outfits.</p>
      <p class="guidance">Upload it and we'll build <strong>three new outfits</strong> around it.</p>
      <p class="guidance">Or upload a full outfit you love — we'll find similar ones.</p>
    </div>

    <div class="card upload">
      <div class="upload-actions">
        <label class="upload-btn">
          <div class="upload-btn-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
          </div>
          <span class="upload-btn-label">Upload photo</span>
          <span class="upload-btn-sub">From your library</span>
          <input type="file" accept="image/*" (change)="onFileChange($event)" multiple hidden />
        </label>

        <div class="upload-divider"></div>

        <label class="upload-btn camera-btn">
          <div class="upload-btn-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
          </div>
          <span class="upload-btn-label">Take a photo</span>
          <span class="upload-btn-sub">Use your camera</span>
          <input type="file" accept="image/*" capture="environment" (change)="onFileChange($event)" hidden />
        </label>
      </div>

      <div class="preview-list" *ngIf="files.length > 0">
        <div class="preview-item" *ngFor="let file of files; let i = index">
          <div class="file-info">
            <div class="file-name">
              <div class="file-dot"></div>
              <span>{{ file.name }}</span>
            </div>
            <button class="remove" (click)="removeFile(i)">✕</button>
          </div>
        </div>
      </div>
    </div>

    <button class="generate-type" (click)="generateSimilarOutfits()" [class.selected]="selectedOption === GenerateOutfitTypes.SimilarOutfits">
      <span class="btn-icon">✨</span>
      <span class="btn-label">Generate similar outfits</span>
      <span class="btn-check">✓</span>
    </button>
    <button class="generate-type" (click)="generateOutfitsUsingItems()" [class.selected]="selectedOption === GenerateOutfitTypes.OutfitsUsingItems">
      <span class="btn-icon">👗</span>
      <span class="btn-label">Build outfits using my items</span>
      <span class="btn-check">✓</span>
    </button>
  </div>
`,
  styles: [`
    .upload-actions {
    display: flex;
    flex-direction: row;
  }

  .upload-btn {
    flex: 1;
    padding: 28px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    transition: background 0.18s ease;
    text-align: center;
  }

  .upload-btn:hover {
    background: #eaf1f6;
  }

  .upload-btn-icon {
    width: 44px;
    height: 44px;
    background: #dce7ef;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 4px;
    transition: background 0.18s;
  }

  .upload-btn:hover .upload-btn-icon {
    background: #c8d9e6;
  }

  .upload-btn-icon svg {
    width: 22px;
    height: 22px;
    stroke: #114AB1;
  }

  .upload-btn-label {
    font-size: 14px;
    font-weight: 600;
    color: #114AB1;
    letter-spacing: -0.01em;
  }

  .upload-btn-sub {
    font-size: 11.5px;
    color: #6793AC;
  }

    .camera-btn {
    display: none; /* hidden by default (desktop) */
  }

  @media (pointer: coarse) {
    .camera-btn {
      display: flex; /* show on touch devices (mobile/tablet) */
    }

    .upload-divider {
      display: block; /* show divider only when camera btn is visible */
    }
  }

  .upload-divider {
    display: none; /* hidden by default too */
  }

  .upload-divider {
    width: 1px;
    background: #dce7ef;
    margin: 16px 0;
  }

    .upload-component {
      width: 100%;
      max-width: 480px;
      padding: 20px 0 8px;
    }

    .guidance-block {
      background: #eaf1f6;
      border: 1px solid #dce7ef;
      border-radius: 14px;
      padding: 16px 20px;
      margin: 0 16px 16px;
    }

    .guidance {
      font-size: 13.5px;
      color: #6793AC;
      line-height: 1.7;
      text-align: center;
      margin: 0;
      padding: 3px 0;
    }

    .card {
      margin: 0 16px 12px;
      border-radius: 16px;
      background: #ffffff;
      border: 1px solid #dce7ef;
      overflow: hidden;
    }

    .preview-list {
      border-top: 1px solid #eaf1f6;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .preview-item {
      background: #f2f5f8;
      border-radius: 10px;
      padding: 8px 12px;
    }

    .file-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
      color: #114AB1;
    }

    .file-name {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .file-dot {
      width: 8px;
      height: 8px;
      background: #E4580B;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .remove {
      background: transparent;
      border: none;
      color: #6793AC;
      font-size: 14px;
      cursor: pointer;
      padding: 2px 4px;
      border-radius: 6px;
      transition: color 0.15s, background 0.15s;
    }

    .remove:hover {
      color: #E4580B;
      background: #fdf0ea;
    }

    .generate-type {
      width: calc(100% - 32px);
      margin: 6px 16px;
      padding: 13px 16px;
      border-radius: 12px;
      background: #ffffff;
      color: #114AB1;
      border: 1.5px solid #dce7ef;
      font-size: 14.5px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.18s ease;
      letter-spacing: -0.01em;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .generate-type .btn-icon {
      width: 30px;
      height: 30px;
      background: #eaf1f6;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      font-size: 15px;
      transition: background 0.18s;
    }

    .generate-type:hover {
      background: #eaf1f6;
      border-color: #6793AC;
    }

    .generate-type.selected {
      background: #114AB1;
      color: #ffffff;
      border-color: #114AB1;
      box-shadow: 0 4px 14px rgba(17,74,177,0.22);
    }

    .generate-type.selected .btn-icon {
      background: rgba(255,255,255,0.18);
    }

    .generate-type.selected:hover {
      background: #0d3d96;
    }

    .btn-label { flex: 1; }

    .btn-check {
      font-size: 13px;
      opacity: 0;
      transition: opacity 0.15s;
    }

    .generate-type.selected .btn-check {
      opacity: 1;
    }
  `]
})
export class UploadComponent {
  files: File[] = [];
  selectedOption: GenerateOutfitTypes | null = null;

  GenerateOutfitTypes = GenerateOutfitTypes;

  @Output() imageSelected = new EventEmitter<File[]>();
  @Output() optionSelected = new EventEmitter<GenerateOutfitTypes>();

  generateSimilarOutfits() {
    this.selectedOption = GenerateOutfitTypes.SimilarOutfits;
    this.optionSelected.emit(this.selectedOption);
  }

  generateOutfitsUsingItems() {
    this.selectedOption = GenerateOutfitTypes.OutfitsUsingItems;
    this.optionSelected.emit(this.selectedOption);
  }

  onFileChange(event: any) {
    const selectedFiles: FileList = event.target.files;

    if (!selectedFiles || selectedFiles.length === 0) return;

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];

      if (!file.type.startsWith('image/')) continue;

      this.files.push(file);
    }

    this.imageSelected.emit(this.files);
  }

  removeFile(index: number) {
    this.files.splice(index, 1);
    this.imageSelected.emit(this.files);
  }
}