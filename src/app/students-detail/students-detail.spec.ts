import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentsDetail } from './students-detail';

describe('StudentsDetail', () => {
  let component: StudentsDetail;
  let fixture: ComponentFixture<StudentsDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentsDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentsDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
