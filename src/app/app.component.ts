import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  


StudentName = "Geya"; // Step 1
StudentLocation = "India";
StudentAge = 23;
StudentDetails = {
  MotherName : "Mommy",
  FatherName : "Daddy"
}
Hobbies = ["Reading","Writing","Playing","Traveling"," Singing"];


showStudentMessage(event:any, age:number,  name:String){
  console.log(event);
  console.log(age);
  console.log(name);
}

  showStudentBooks(eventdeta:any){
    console.log(eventdeta);

  }




}
