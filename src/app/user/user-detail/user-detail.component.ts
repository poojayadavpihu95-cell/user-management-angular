import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.scss']
})
export class UserDetailComponent {

 user:any;

 constructor(private route:ActivatedRoute,
             private service:UserService){}

 ngOnInit(){
  const id=this.route.snapshot.params['id'];
  this.service.getUsers().subscribe(res=>{
    this.user=res.find(u=>u.id==id);
  });
 }
}
