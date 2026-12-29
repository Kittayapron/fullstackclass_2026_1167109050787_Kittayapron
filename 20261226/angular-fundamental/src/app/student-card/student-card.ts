import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../../model/student';

@Component({
  imports: [],
  selector: 'app-student-card',
  styleUrl: './student-card.scss',
  templateUrl: './student-card.html',
})
export class StudentCard {
  @Input() student: Student | null = null;
  @Output() deleteStudent: EventEmitter<Student | null> = new EventEmitter<Student | null>();
}
