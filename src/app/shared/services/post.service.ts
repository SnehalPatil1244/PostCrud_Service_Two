import { Injectable } from '@angular/core';
import { Ipost, IpostRes } from '../models/post';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {
EditPostSub$ : Subject<Ipost> = new Subject<Ipost>()
  PostArr : Array<Ipost> = [
        {
            id: '1',
            title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
            content: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
        },
        {
            id: '2',
            title: "qui est esse",
            content: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
        },
        {
            id: '3',
            title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
            content: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut"
        },
        {
            id: '4',
            title: "eum et est occaecati",
            content: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit"
        }
    ];
  constructor() { }

  fetchpotsdata ():Observable<Ipost[]>{
    return of(this.PostArr)
  }

  onpostadd(postobj : Ipost) :Observable<IpostRes>{
    this.PostArr.push(postobj)
    return of({
      msg : `The New Post Is ${postobj.id} Is Added Successfully !!`,
      data : postobj
    })
  }

  onpostremove(id : string) : Observable<IpostRes>{
    let getindex = this.PostArr.findIndex(s => s.id === id)
     let removeid = this.PostArr.splice(getindex,1)
    return of({
      msg : `The Post Is ${removeid[0].id} Is Removed Successfully !!`,
      data : removeid[0]
    })
  }
  onupdatepost(updatedobj : Ipost) : Observable<IpostRes>{
    let getindex = this.PostArr.findIndex(s => s.id === updatedobj.id)
    this.PostArr[getindex] = updatedobj
    return of({
      msg : `The Post Is ${updatedobj.id} Is Updated Successfully !!`,
      data : updatedobj
    })
  }
}
