import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Coment } from '../Coment';
import { Response } from '../Response';

@Injectable({
  providedIn: 'root'
})
export class ComentService {
  baseApiUrl = environment.baseApiUrl
  apiUrl = `${this.baseApiUrl}api/moments`

  constructor(private http: HttpClient) { }

  createComment(data: Coment): Observable<Response<Coment>>{
    const url = `${this.apiUrl}/${data.momentId}/coments`
    return this.http.post<Response<Coment>>(url,data)
  }
}
