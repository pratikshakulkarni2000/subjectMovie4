import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Imovies, Ires } from '../models/movies';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  BASE_URL : string = environment.BASE_URL
  MOVIES_URL : string = `${this.BASE_URL}/movies.json`

  constructor(
    private _http : HttpClient
  ) { }

  private newMovieSub$ : Subject<Imovies> = new Subject<Imovies>()
  newMovieObs$ : Observable<Imovies> = this.newMovieSub$.asObservable()
  setMovie(m : Imovies){
    this.newMovieSub$.next(m)
  }

  
  private editMovieSub$ : Subject<Imovies> = new Subject<Imovies>()
  editMovieObs$ : Observable<Imovies> = this.editMovieSub$.asObservable()
  setEditMovie(m : Imovies){
    this.editMovieSub$.next(m)
  }

  
  private updateMovieSub$ : Subject<Imovies> = new Subject<Imovies>()
  updateMovieObs$ : Observable<Imovies> = this.updateMovieSub$.asObservable()
  setUpdateMovie(m : Imovies){
    this.updateMovieSub$.next(m)
  }

  
  private removeSub$ : Subject<string> = new Subject<string>()
  removeMovieObs$ : Observable<string> = this.removeSub$.asObservable()
  setRemoveMovie(m : string){
    this.removeSub$.next(m)
  }

   fetchAllMovies() : Observable<Imovies[]>{
    return this._http.get<any>(this.MOVIES_URL).pipe(
      map(obj => {
        let movArr : Array<Imovies> = []
        for(const key in obj){
          movArr.unshift({...obj[key],id : key})
        }
        return movArr
      })
    )
  }

  createMovie(m : Imovies) : Observable<Ires>{
    return this._http.post<any>(this.MOVIES_URL,m)
  }

  removeMovie(id : string) : Observable<any>{
    let REMOVE_URL = `${this.BASE_URL}/movies/${id}.json`
    return this._http.delete(REMOVE_URL)
  }

  updateMovie(up : Imovies) : Observable<Imovies>{
    let UPDATE_URL  = `${this.BASE_URL}/movies/${up.id}.json`
    return this._http.patch<Imovies>(UPDATE_URL,up)
  }

  
}
