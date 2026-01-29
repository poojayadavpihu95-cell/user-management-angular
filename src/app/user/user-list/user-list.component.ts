import { Component } from '@angular/core';
import { UserService } from '../user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent {
 users:any[]=[];
 filtered:any[]=[];
 loading=true;

 constructor(private service:UserService, private router:Router){}

 ngOnInit(){
  this.service.getUsers().subscribe(res=>{
   this.users = res.map(u=>({
     ...u,
     status: Math.random()>0.5 ? 'Active':'Inactive'
   }));

   this.filtered=this.users;
   this.loading=false;
  });
 }

 search(e:any){
  const v=e.target.value.toLowerCase();
  this.filtered=this.users.filter(u=>
   u.name.toLowerCase().includes(v) ||
   u.username.toLowerCase().includes(v)
  );
 }

 filterStatus(s:string){
  if(s==='All') this.filtered=this.users;
  else this.filtered=this.users.filter(u=>u.status===s);
 }
 view(id:number){
 this.router.navigate(['/user',id]);
}
}
