import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SensorService {
  private apiUrl = 'http://localhost:3000';
  constructor(private httpClient: HttpClient) {}

  getSoilMoistureSensors<T>() {
    return this.httpClient.get(`${this.apiUrl}/info/soilMoistureSensors`);
  }

  async getSoilMoisture<T>(): Promise<T> {
    return await firstValueFrom(this.httpClient.get<T>(`${this.apiUrl}/info/soilMoistureSensors`));
  }

  async getWindowStatus<T>(): Promise<T> {
    return await firstValueFrom(
      this.httpClient.get<T>(`${this.apiUrl}/motor/getWindowStatus`)
    );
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

  getAirSensor<T>() {//localhost:3000/temperature/getTemperature
    return this.httpClient.get(`${this.apiUrl}/temperature/getTemperature`);
  }

  startIrrigation<T>() {
    return this.httpClient.post(`${this.apiUrl}/irrigation/startIrrigation`, {});
  }

  stopIrrigation<T>() {
    return this.httpClient.post(`${this.apiUrl}/irrigation/stopIrrigation`, {});
  }


}
