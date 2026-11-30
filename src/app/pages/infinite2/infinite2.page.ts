import {Component, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  InfiniteScrollCustomEvent, IonAvatar, IonBadge,
  IonContent,
  IonHeader, IonInfiniteScroll, IonInfiniteScrollContent, IonItem, IonLabel, IonList,
  IonTitle,
  IonToolbar,
  LoadingController
} from '@ionic/angular';
import {DataService} from "../../services/data-service";
import {Movie} from "../../common/models/movie.model";
import {HeaderComponent} from "../../components/header/header.component";
import {environment} from "../../../environments/environment";

@Component({
  selector: 'app-infinite2',
  templateUrl: './infinite2.page.html',
  styleUrls: ['./infinite2.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, IonList, IonItem, IonAvatar, IonLabel, IonBadge, IonInfiniteScroll, IonInfiniteScrollContent]
})
export class Infinite2Page implements OnInit {
  private readonly dataService: DataService = inject(DataService);
  private readonly LoadingCtrl: LoadingController = inject(LoadingController);
  movies = signal<Movie[]>([]);
  currentPage = signal<number>(1);
  imagePath = environment.images + '/w92/';

  constructor() { }

  ngOnInit() {
    this.loadMovies();
  }

  private async loadMovies(event?: InfiniteScrollCustomEvent) {
    const loading = await this.LoadingCtrl.create({
      spinner: 'crescent',
      message: 'Loading...',
    });
    await loading.present();

    this.dataService.getMovies(this.currentPage()).subscribe(
      {
        next: res => {
          loading.dismiss();
          this.movies.update(items =>
            [...items, ...res.results]);
          event?.target.complete();
          if (event){
            event.target.disabled =
              this.currentPage() === res.total_pages;
          }
        },
        error: err => {
          console.error(err);
        },
        complete: () => {
          console.log('Finished loading');
        }
      }
    )
  }

  loadMore(event: InfiniteScrollCustomEvent){
    this.currentPage.update(pag => pag +1);
    this.loadMovies(event);
  }
}
