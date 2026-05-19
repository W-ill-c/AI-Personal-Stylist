import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Outfit } from '../interfaces/Outfit';

@Component({
  selector: 'app-outfit-card',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="card">
    <div class="card-header">
      <h2>{{ outfit.title }}</h2>
      <div class="cost-badge">{{ outfit.cost }}</div>
    </div>
    <p class="desc">{{ outfit.description }}</p>
    <div class="sections">
      <div class="section" *ngIf="outfit.upper.length">
        <div class="section-title">
          <span class="dot" style="background:#4f6ef7"></span>Upper
        </div>
        <a *ngFor="let item of outfit.upper" [href]="item.link" target="_blank" class="item-link">
          {{ item.name }} ↗
        </a>
      </div>
      <div class="section" *ngIf="outfit.lower.length">
        <div class="section-title">
          <span class="dot" style="background:#7c5ffc"></span>Lower
        </div>
        <a *ngFor="let item of outfit.lower" [href]="item.link" target="_blank" class="item-link">
          {{ item.name }} ↗
        </a>
      </div>
      <div class="section" *ngIf="outfit.accessories.length">
        <div class="section-title">
          <span class="dot" style="background:#10b981"></span>Accessories
        </div>
        <a *ngFor="let item of outfit.accessories" [href]="item.link" target="_blank" class="item-link">
          {{ item.name }} ↗
        </a>
      </div>
    </div>
  </div>
`,
  styles: [`
  .card {
    width: 300px;
    min-width: 300px;
    background: #ffffff;
    padding: 18px;
    border-radius: 18px;
    scroll-snap-align: start;
    border: 1px solid #dce7ef;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .card-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
  }

  h2 {
    font-size: 15px;
    font-weight: 700;
    color: #114AB1;
    margin: 0;
    letter-spacing: -0.02em;
    line-height: 1.3;
    flex: 1;
  }

  .cost-badge {
    background: #E4580B;
    color: #ffffff;
    font-size: 12px;
    font-weight: 700;
    padding: 4px 9px;
    border-radius: 8px;
    white-space: nowrap;
    letter-spacing: -0.01em;
  }

  .desc {
    font-size: 12.5px;
    color: #6793AC;
    line-height: 1.6;
    margin: 0;
  }

  .sections {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .section {
    background: #f2f5f8;
    border-radius: 11px;
    padding: 10px 12px;
  }

  .section-title {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: #6793AC;
    margin-bottom: 7px;
  }

  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .item-link {
    display: block;
    font-size: 13px;
    color: #114AB1;
    text-decoration: none;
    padding: 2px 0;
    transition: color 0.15s;
    font-weight: 500;
  }

  .item-link:hover {
    color: #E4580B;
  }
`]
})
export class OutfitCardComponent {
  @Input() outfit!: Outfit;
}