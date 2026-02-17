import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MovieService } from '../../service/movie.service';
import { Imovies } from '../../models/movies';

@Component({
  selector: 'app-movie-form',
  templateUrl: './movie-form.component.html',
  styleUrls: ['./movie-form.component.scss']
})
export class MovieFormComponent implements OnInit {

  movieForm !: FormGroup
  isInEditMode : boolean = false
  editId !: string

  ratingg = [1,2,3,4,5,6,7,8]

  constructor(
    private _movieService : MovieService
  ) { }

  ngOnInit(): void {
    this.createForm()
    this.patch()
  }

  createForm(){
    this.movieForm = new FormGroup({
      title : new FormControl(null,[Validators.required]),
      overview : new FormControl(null,[Validators.required]),
      image : new FormControl(null,[Validators.required]),
      rating : new FormControl(null,[Validators.required]),
      year : new FormControl(null,[Validators.required]),
    })
  }

  get f(){
    return this.movieForm.controls
  }

  onSubmit(){
    if(this.movieForm.valid){
      let obj = this.movieForm.value

      console.log(obj);

      this._movieService.createMovie(obj).subscribe({
        next : data => {
          console.log(data);
          this.movieForm.reset()

          this._movieService.setMovie({...obj,id:data.name})
        }
      })
    }
  }

  patch(){
    this._movieService.editMovieObs$.subscribe({
      next : data => {
        this.movieForm.patchValue(data)
        this.isInEditMode = true
        this.editId = data.id
      }
    })
  }

  onUpdate(){
    if(this.movieForm.valid){
      let obj : Imovies = {
        ...this.movieForm.value,
        id : this.editId
      }
      console.log(obj);
      
      this._movieService.updateMovie(obj).subscribe({
        next : data => {
          this.isInEditMode = false
          this.movieForm.reset()

          this._movieService.setUpdateMovie(obj)
        },
        error : err => {
          console.log(err)
        }
      })
    }
  }

}
