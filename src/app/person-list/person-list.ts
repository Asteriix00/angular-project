import { Component, signal } from '@angular/core';
import { Person } from '../person/person';

@Component({
  selector: 'app-person-list',
  imports: [Person],
  templateUrl: './person-list.html',
  styleUrl: './person-list.scss',
})
export class PersonList {
  persons = signal([
    {
      name: 'Amine',

      age: 22,

      email: 'amine@example.com',
    },

    {
      name: 'Ali',

      age: 27,

      email: 'ali@example.com',
    },

    {
      name: 'Sara',

      age: 23,

      email: 'sara@example.com',
    },
  ]);
}
