import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StudentsService, Student } from '../students';
import { AgeFormatPipe } from '../pipes/age-format-pipe';

@Component({
  selector: 'app-students-list',
  imports: [CommonModule, RouterLink, AgeFormatPipe],
  templateUrl: './students-list.html',
  styleUrl: './students-list.css',
})
export class StudentsList {
  students = signal<Student[]>([]);

  constructor(private studentsService: StudentsService) {
    this.students.set(this.studentsService.getStudents());
  }
}
