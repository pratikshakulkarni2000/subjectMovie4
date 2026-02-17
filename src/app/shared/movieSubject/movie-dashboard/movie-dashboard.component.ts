import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../service/movie.service';
import { Imovies } from '../../models/movies';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {

  moviesArr : Array<Imovies> = []

  constructor(
    private _movieService : MovieService,
    private _snackbar : SnackbarService
  ) { }

  trackById(index : number,m : Imovies){
    return m.id
  }

  ngOnInit(): void {
    this.fetchData()
    this.onAdd()
    this.onUpdate()
    this.onRemoveMo()
  }

  fetchData(){
    this._movieService.fetchAllMovies().subscribe({
      next : data => {
        console.log(data);
        this.moviesArr = data
        this._snackbar.opensnackbar(`Fetched data successfully!!!`)
      }
    })
  }


  onAdd(){
    this._movieService.newMovieObs$.subscribe({
      next : data => {
        this.moviesArr.unshift(data)
        this._snackbar.opensnackbar(`Card is added successfully!!!`)
      }
    })
  }

  onUpdate(){
    this._movieService.updateMovieObs$.subscribe({
      next :data => {
        let get = this.moviesArr.findIndex(u => u.id === data.id)
        this.moviesArr[get] = data
        this._snackbar.opensnackbar(`Card is updated successfully!!!`)
      }
    })
  }

  onRemoveMo(){
    this._movieService.removeMovieObs$.subscribe({
      next : data => {
        let get = this.moviesArr.findIndex(u => u.id === data)
        this.moviesArr.splice(get,1)

        this._snackbar.opensnackbar(`Card is removed successfully!!!`)
      }
    })
  }

}
