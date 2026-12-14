import {inject, Service} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {map, Observable} from "rxjs";
import {Componente} from "../common/interfaces";
import {User} from "../common/models/user.model";
import {ApiResponseMovieDB} from "../common/models/movie.model";
import {environment} from "../../environments/environment";
import {Album} from "../common/models/album.model";
import {MovieSearch} from "../common/models/movie-search.model";
import {ApiResponseRandomUsers} from "../common/models/random-user.model";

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

  getMovies(page:number): Observable<ApiResponseMovieDB>{
    return this.http.get<ApiResponseMovieDB>(
      environment.baseUrl + '/movie/popular?api_key=' +
      environment.apiKey + '&page=' + page
    )
  }

  getAlbums(): Observable<Album[]>{
    return this.http.get<Album[]>(
      this.URLBaseJsonPlaceHolder + '/albums',
    )
  }

  getMoviesSearch(title: string): Observable<MovieSearch[]>{
    return this.http.get<MovieSearch[]>(
      environment.urlMovieSearch + '/byName?name=' + title
    )
  }

  getRandomUsers(): Observable<any>{
    return this.http.get<ApiResponseRandomUsers>(
      environment.urlRandomUsers
    ).pipe(
      map(response => response.results),
    )
  }
}
