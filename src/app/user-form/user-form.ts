import { Component, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface UserFormData {
  email: string;
  name: string;
}

@Component({
  selector: 'app-user-form',
  imports: [FormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm {
  email = signal<string>('');
  name = model<string>('');

  formSubmitted = output<UserFormData>();

  onSubmit(): void {
    this.formSubmitted.emit({
      email: this.email(),
      name: this.name(),
    });
  }
}
