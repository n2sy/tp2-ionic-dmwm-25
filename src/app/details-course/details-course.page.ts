import { Component, inject, OnInit } from '@angular/core';
import { Course } from '../models/course.model';
import { ActivatedRoute } from '@angular/router';
import { GestionCourse } from '../services/gestion-course';

@Component({
  selector: 'app-details-course',
  templateUrl: './details-course.page.html',
  styleUrls: ['./details-course.page.scss'],
  standalone: false,
})
export class DetailsCoursePage {
    selectedCourse : Course;
    activatedRoute = inject(ActivatedRoute);
    courseSer = inject(GestionCourse);
    
    ngOnInit() {
     this.selectedCourse = this.courseSer.getCourseById(this.activatedRoute.snapshot.paramMap.get('id'));
     
     console.log(this.selectedCourse);
     
    }
   
}
