import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OutfitCardComponent } from './outfit-card.component';
import { Outfit } from '../interfaces/Outfit';

@Component({
    selector: 'app-results',
    standalone: true,
    imports: [CommonModule, OutfitCardComponent],
    template: `
  <div class="results-wrapper" *ngIf="outfits.length">
    <div class="section-heading">Your outfits</div>
    <div class="carousel">
      <app-outfit-card *ngFor="let outfit of outfits" [outfit]="outfit"></app-outfit-card>
    </div>
  </div>
`,
    styles: [`
  .results-wrapper {
    width: 100%;
    padding: 0 0 4px;
  }

  .section-heading {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #6793AC;
    padding: 0 20px 10px;
  }

  .carousel {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding: 4px 16px 12px;
    gap: 10px;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }

  .carousel::-webkit-scrollbar { display: none; }
`]
})
export class ResultsComponent {
    @Input() outfits: Outfit[] = [];
}