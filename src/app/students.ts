import { Injectable } from '@angular/core';
export interface Student {
id: number;
name: string;

age: number;
grade: string;
}
@Injectable({
providedIn: 'root'
})
export class StudentsService {
private students: Student[] = [
{ id: 1, name: 'Ahmed Ali', age: 12, grade:
'6ème' },
{ id: 2, name: 'Sara Ben Salah', age: 11,
grade: '5ème' },
{ id: 3, name: 'Youssef Hammami', age: 13,
grade: '7ème' }
];
getStudents() {
return this.students;
}
getStudentById(id: number) {
return this.students.find(s => s.id === id);
}
}