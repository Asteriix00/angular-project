import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Header } from './header/header';
import { TaskList } from './task-list/task-list';
import { Catalogue } from './catalogue/catalogue';
import { UserForm, UserFormData } from './user-form/user-form';
import { PersonList } from './person-list/person-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, About, Header, TaskList, Catalogue, UserForm, PersonList],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('example-01');
  userName = signal<string>('');
  handleFormSubmit(data: UserFormData): void {
  }
}
