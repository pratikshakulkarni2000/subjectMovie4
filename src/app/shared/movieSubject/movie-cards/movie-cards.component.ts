import { Component, Input, OnInit } from '@angular/core';
import { Imovies } from '../../models/movies';
import { MovieService } from '../../service/movie.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-movie-cards',
  templateUrl: './movie-cards.component.html',
  styleUrls: ['./movie-cards.component.scss']
})
export class MovieCardsComponent implements OnInit {

  @Input() data !: Imovies

  constructor(
    private _service : MovieService,
    private _dialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  onEdit(){
    this._service.setEditMovie(this.data)
  }

  onRemove(){
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are you sure to remove this card?`
    matConfig.width = "500px"

    let matRef = this._dialog.open(GetConfirmComponent,matConfig)
    matRef.disableClose = true
    matRef.afterClosed().subscribe(res => {
      if(res){
        this._service.removeMovie(this.data.id).subscribe({
          next : data => {
            this._service.setRemoveMovie(this.data.id)
          },
          error : err => {
            console.log(err)
          }
        })
      }
    })
  }

}
