import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { flatMap } from 'rxjs';
import { Ipost } from '../../models/post';
import { PostService } from '../../services/post.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
  Editobj !: Ipost
isInEditMode : boolean = false
@ViewChild('PostForm') PostForm !: NgForm
  constructor(private postservice : PostService,
              private snackbar : SnackbarService,
              
  ) { }

  ngOnInit(): void {
    this.postpatchvalue()
  }
  onpostsubmit(){
    if(this.PostForm.valid){
      let postobj : Ipost = {
        ...this.PostForm.value,id:Date.now().toString()
      }
      this.PostForm.reset()
      this.postservice.onpostadd(postobj)
      .subscribe({
        next : data => {
          this.snackbar.opensnackbar(data.msg)
        },
        error : err =>{
          this.snackbar.opensnackbar(err.msg)
        }
      })
    }
  }

  postpatchvalue(){
    this.postservice.EditPostSub$.subscribe({
      next : data =>{
        this.Editobj = data
        this.isInEditMode = true
        this.PostForm.form.patchValue(data)
      }
    })
  }

  onUpdate(){
    if(this.PostForm.valid){
      let updatedobj : Ipost = {
        ...this.PostForm.value,id: this.Editobj.id
      }
      this.PostForm.reset()
      this.isInEditMode = false
      this.postservice.onupdatepost(updatedobj)
      .subscribe({
        next : data => this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })
    }
  }

}
