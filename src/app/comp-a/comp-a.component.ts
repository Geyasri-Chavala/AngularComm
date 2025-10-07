import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css']
})
export class CompAComponent {

   // 3rd step
  @Input("inputStudentName") inputStudentName:any;
  @Input("inputStudentLocation") inputStudentLocation:any;
  @Input("inputStudentAge") inputStudentAge:any;
  @Input("inputStudentDetails") inputStudentDetails:any;
  @Input("inputStudentHobbies") inputStudentHobbies:any;


  ShowStudent(){
    console.log(this.inputStudentName);
    console.log(this.inputStudentLocation);
    console.log(this.inputStudentAge);
    console.log(this.inputStudentDetails);
    console.log(this.inputStudentHobbies);

    this.SendStudent.emit(".........Today is Tuesday.........");
    this.SendStudentSubjects.emit(["html", "css", "js", "ts", "angular"]);
  }

  evtStudentBooks(){
    this.SendStudentSubjects.emit(["html", "css", "js", "ts", "angular"]);


  }
    
@Output("SendStudent") SendStudent = new EventEmitter<string>();


@Output("SendStudentSubjects") SendStudentSubjects = new EventEmitter<string[]>();



}
