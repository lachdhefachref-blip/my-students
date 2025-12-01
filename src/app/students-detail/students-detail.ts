import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentsService, Student } from '../students';
import { AgeFormatPipe } from '../pipes/age-format-pipe';

@Component({
  selector: 'app-students-detail',
  imports: [CommonModule, RouterLink, AgeFormatPipe],
  templateUrl: './students-detail.html',
  styleUrl: './students-detail.css',
})
export class StudentsDetail implements OnInit {
  student = signal<Student | null>(null);

  constructor(
    private route: ActivatedRoute,
    private studentsService: StudentsService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      const foundStudent = this.studentsService.getStudents().find(s => s.id === id);
      this.student.set(foundStudent || null);
    });
  }
}
