import {
  Component,
  forwardRef,
  Input as AngularInput
} from '@angular/core';

import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR
} from '@angular/forms';

import { UiClasses } from '../../../../theme';

type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'search'
  | 'date'
  | 'time'
  | 'url';

@Component({
  selector: 'app-input',
  imports: [],
  templateUrl: './input.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Input),
      multi: true
    }
  ]
})
export class Input implements ControlValueAccessor {
  @AngularInput() id = '';
  @AngularInput() name = '';
  @AngularInput() type: InputType = 'text';
  @AngularInput() placeholder = '';
  @AngularInput() readonly = false;
  @AngularInput() error = '';

  value = '';
  disabled = false;

  ui = UiClasses;

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  get inputClass(): string {
    return this.error
      ? `${this.ui.input} ${this.ui.inputError}`
      : this.ui.input;
  }

  writeValue(value: string | null): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.onChange(this.value);
  }

  onBlur(): void {
    this.onTouched();
  }
}