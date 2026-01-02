import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { ListTopicoDto } from '@shared/models/list-topico.dto';
import { delay, Observable, timeInterval } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardApi {

  private http = inject(HttpClient);
  private baseUrl = environment.baseUrl;

  listarTopicos(filtro: string = ""): Observable<ListTopicoDto> {
    return this.http
      .get<ListTopicoDto>(`${this.baseUrl}/dashboard`, {
        params: {
          filtro
        }
      })
      .pipe(
         delay(300)
      );
  }

}
