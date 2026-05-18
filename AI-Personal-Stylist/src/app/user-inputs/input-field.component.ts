import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-field',
  standalone: true,
  imports: [FormsModule, CommonModule],
template: `
  <div class="field">
    <label class="field-label">
      {{ label }}<span *ngIf="required" class="required">*</span>
    </label>
    <input
      class="field-input"
      [placeholder]="placeholder"
      [(ngModel)]="value"
      (ngModelChange)="onChange()" />
  </div>
`,
styles: [`
  .field {
    width: 448px;
    padding: 0px 13px 16px 13px;
  }

  .field-label {
    display: block;
    margin-bottom: 5px;
    font-size: 13px;
    font-weight: 600;
    color: #114AB1;
    letter-spacing: -0.01em;
  }

  .required {
    color: #E4580B;
    margin-left: 2px;
  }

  .field-input {
    width:100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1.5px solid #dce7ef;
    font-size: 14.5px;
    color: #0d2a5e;
    background: #f2f5f8;
    outline: none;
    transition: border-color 0.15s, background 0.15s, box-shadow 0.15s;
    font-family: inherit;
  }

  .field-input::placeholder {
    color: #9bb5c5;
  }

  .field-input:focus {
    border-color: #114AB1;
    background: #ffffff;
    box-shadow: 0 0 0 3px rgba(17,74,177,0.1);
  }
`]
})
export class InputFieldComponent {
  @Input() label!: string;
  @Input() placeholder: string = '';
  @Input() required: boolean = false;
  @Input() value: string = '';

  @Output() valueChange = new EventEmitter<string>();

  onChange() {
    this.valueChange.emit(this.value);
  }
}