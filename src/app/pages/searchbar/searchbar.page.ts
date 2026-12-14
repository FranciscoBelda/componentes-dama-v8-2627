import {Component, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonAvatar,
  IonBackButton, IonBadge, IonButton, IonButtons,
  IonContent,
  IonHeader, IonIcon, IonItem, IonLabel, IonList, IonMenuToggle, IonSearchbar,
  IonTitle,
  IonToolbar,
  SearchbarCustomEvent
} from '@ionic/angular';
import {DataService} from "../../services/data-service";
import {Album} from "../../common/models/album.model";
import {FiltroPipe} from "../../pipes/filtro-pipe";
import {addIcons} from "ionicons";
import {power} from "ionicons/icons";
import {MovieSearch} from "../../common/models/movie-search.model";

@Component({
  selector: 'app-searchbar',
  templateUrl: './searchbar.page.html',
  styleUrls: ['./searchbar.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonAvatar, IonBackButton, IonButtons, IonMenuToggle, IonSearchbar, IonList, FiltroPipe, IonItem, IonButton, IonIcon, IonLabel, IonBadge]
})
export class SearchbarPage implements OnInit {
  private readonly dataService: DataService = inject(DataService);
  albums = signal<Album[]>([]);
  textoBuscar = signal('');
  moviesOn = signal(false);
  movies = signal<MovieSearch[]>([]);

  constructor() {
    addIcons({power})
  }

  ngOnInit() {
    this.loadAlbums();
    this.loadMovies();
  }

  private loadAlbums() {
    this.dataService.getAlbums().subscribe(
      {
        next: data => {
          this.albums.set(data);
        },
        error: error => {
          console.error(error);
        }
      }
    )
  }

  buscar(event: SearchbarCustomEvent){
    const text = event.detail.value as string;
    this.textoBuscar.set(text);
    if (this.moviesOn()){
      this.loadMovies(text);
    }
  }

  private loadMovies(title?: string) {
    this.dataService.getMoviesSearch(title || '').subscribe(
      {
        next: data => {
          this.movies.set(data);
        },
        error: error => {
          console.error(error);
        }
      }
    )
  }
}
