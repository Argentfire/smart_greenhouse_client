import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SensorService {
  private apiUrl = 'http://localhost:3000';
  constructor(private httpClient: HttpClient) {}

  getSoilMoistureSensors<T>() {
    return this.httpClient.get(`${this.apiUrl}/info/soilMoistureSensors`);
  }

  getSoilMoistureSensor<T>(sensorId: any) {
    return this.httpClient.get(`${this.apiUrl}/info/soilMoistureSensor`, sensorId);
  }

  getIrrigationStatus<T>() {
    return this.httpClient.get(`${this.apiUrl}/irrigation/getIrrigationStatus`);
  }

  getHumidifierStatus<T>() {
    return this.httpClient.get(`${this.apiUrl}/irrigation/getHumidifierStatus`);
  }

  getAirSensor<T>() {
    return this.httpClient.get(`${this.apiUrl}/temperature/getTemperature`);
  }
}
