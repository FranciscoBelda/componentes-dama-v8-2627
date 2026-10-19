import {inject, Service} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Componente} from "../common/interfaces";
import {User} from "../common/models/user.model";

@Service()
export class DataService {
  private http: HttpClient = inject(HttpClient);
  private readonly URLBaseJsonPlaceHolder =
    'https://jsonplaceholder.typicode.com';

  getComponentes(): Observable<Componente[]>{
    return this.http.get<Componente[]>(
      "/assets/data/menu.json");
  }

  getUsers(): Observable<User[]>{
    return this.http.get<User[]>(
      this.URLBaseJsonPlaceHolder + '/users',
    )
  }
}
