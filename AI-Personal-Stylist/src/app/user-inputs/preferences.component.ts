import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputFieldComponent } from './input-field.component';
import { Preferences } from '../interfaces/InputFields';

@Component({
  selector: 'app-preferences',
  standalone: true,
  imports: [FormsModule, InputFieldComponent],
  template: `
<div class="card">
  <h3>Style</h3>

  <app-input-field
    label="Style goal"
    placeholder="Casual minimalist look..."
    [required]="true"
    [(value)]="prefs.styleGoal"
    (valueChange)="emit()">
  </app-input-field>

  <app-input-field
    label="Occasion"
    placeholder="Garden BBQ with family and friends..."
    [required]="true"
    [(value)]="prefs.occasion"
    (valueChange)="emit()">
  </app-input-field>

  <app-input-field
    label="Season"
    placeholder="Warm summer day..."
    [required]="true"
    [(value)]="prefs.season"
    (valueChange)="emit()">
  </app-input-field>

  <app-input-field
    label="Fit"
    placeholder="Relaxed fit..."
    [required]="true"
    [(value)]="prefs.fit"
    (valueChange)="emit()">
  </app-input-field>

  <app-input-field
    label="Fabric Type"
    placeholder="Cotton, silk ..."
    [(value)]="prefs.fabricType"
    (valueChange)="emit()">
  </app-input-field>

  <app-input-field
    label="Height"
    placeholder="Average, tall, short ..."
    [(value)]="prefs.height"
    (valueChange)="emit()">
  </app-input-field>

  <app-input-field
    label="Build"
    placeholder="Slim, athletic ..."
    [(value)]="prefs.build"
    (valueChange)="emit()">
  </app-input-field>

  <app-input-field
    label="Gender"
    placeholder="Male, female, non-binary ..."
    [(value)]="prefs.gender"
    (valueChange)="emit()">
  </app-input-field>
</div>
  `,
styles: [`
  .card {
    width: 100%;
    box-sizing: border-box;
    border-radius: 16px;
    background: #ffffff;
    border: 1px solid #dce7ef;
    padding: 0px 15px;
  }

  h3{
    padding-left: 13px;
  }

  .section-label {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #6793AC;
    margin: 0 0 14px;
  }
`]
})
export class PreferencesComponent {
  prefs: Preferences = {
    styleGoal: '',
    occasion: '',
    season: '',
    fit: '',
    fabricType: "",
    height: "",
    build: "",
    gender: ""
  };

  @Output() preferencesChange = new EventEmitter<Preferences>();
  @Output() validChange = new EventEmitter<boolean>();

  emit() {
    this.preferencesChange.emit(this.prefs);
    this.validChange.emit(this.isValid());
  }

  isValid(): boolean {
    return !!(
      this.prefs.styleGoal &&
      this.prefs.occasion &&
      this.prefs.season &&
      this.prefs.fit
    );
  }
}