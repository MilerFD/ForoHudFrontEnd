import { Injectable, signal } from '@angular/core';
import { ApiError } from '@core-http/http/api-error.model';

@Injectable({
  providedIn: 'root'
})
export class Network {
  public dataResponse = signal<ApiError | null>(null);
}
