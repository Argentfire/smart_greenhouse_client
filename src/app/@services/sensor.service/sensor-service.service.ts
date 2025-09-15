import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SensorService {
  private apiUrl = 'http://localhost:3000';
  constructor(private httpClient: HttpClient) {}

  // getSoilMoistureSensors<T>() {
  async getTemperatureSensor<T>() {
    return await firstValueFrom(
      this.httpClient.get<T>(`${this.apiUrl}/info/temperatureSensor`)
    );
  }

  async getSoilMoistureSensors<T>(): Promise<T> {
    return await firstValueFrom(
      this.httpClient.get<T>(`${this.apiUrl}/info/soilMoistureSensors`)
    );
  }

  async getWindowStatus<T>(): Promise<T> {
    return await firstValueFrom(
      this.httpClient.get<T>(`${this.apiUrl}/motor/getWindowStatus`)
    );
  }

  async getIrrigationStatus<T>() {
    return await firstValueFrom(
      this.httpClient.get<T>(`${this.apiUrl}/temperature/getIrrigationStatus`)
    );
  }

  async getHumidifierStatus<T>() {
    return await firstValueFrom(
      this.httpClient.get<T>(`${this.apiUrl}/temperature/getHumidifierStatus`)
    );
  }

  async getAirTemperatureAndHumidity<T>(): Promise<T> {
    return await firstValueFrom(
      this.httpClient.get<T>(
        `${this.apiUrl}/temperature/getTemperatureAndHumidity`
      )
    );
  }

  async getAirTemperature<T>(): Promise<T> {
    return await firstValueFrom(
      this.httpClient.get<T>(`${this.apiUrl}/temperature/getTemperature`)
    );
  }

  async getAirHumidity<T>(): Promise<T> {
    return await firstValueFrom(
      this.httpClient.get<T>(`${this.apiUrl}/temperature/getHumidity`)
    );
  }

  async getTemperatureAutomationConfiguration<T>(): Promise<T> {
    return await firstValueFrom(
      this.httpClient.get<T>(
        `${this.apiUrl}/temperature/getTemperatureControlAutomationConfiguration`
      )
    );
  }

  async getIrrigationConfiguration<T>(): Promise<T> {
    return await firstValueFrom(
      this.httpClient.get<T>(
        `${this.apiUrl}/irrigation/getIrrigationControlAutomationConfiguration`
      )
    );
  }



  startIrrigation<T>() {
    return this.httpClient.post<T>(
      `${this.apiUrl}/irrigation/startIrrigation`,
      {}
    );
  }

  stopIrrigation<T>() {
    return this.httpClient.post<T>(
      `${this.apiUrl}/irrigation/stopIrrigation`,
      {}
    );
  }

  openWindows<T>() {
    return this.httpClient.post<T>(
      `${this.apiUrl}/temperature/openWindows`,
      {}
    );
  }

  closeWindows<T>() {
    return this.httpClient.post<T>(
      `${this.apiUrl}/temperature/closeWindows`,
      {}
    );
  }

  startHumidifier<T>() {
    return this.httpClient.post<T>(
      `${this.apiUrl}/temperature/startHumidifier`,
      {}
    );
  }

  stopHumidifier<T>() {
    return this.httpClient.post<T>(
      `${this.apiUrl}/temperature/stopHumidifier`,
      {}
    );
  }

  async toggleIrrigationManualOverride<T>(state: any = null) {
    return await firstValueFrom(
      this.httpClient.post<T>(
        `${this.apiUrl}/irrigation/setIrrigationManualOverride`,
        state
      )
    );
  }

  async toggleTemperatureControlManualOverride<T>(state: any = null) {
    return await firstValueFrom(
      this.httpClient.post<T>(
        `${this.apiUrl}/temperature/setWindowsManualOverride`,
        state
      )
    );
  }

  async toggleHumidifierControlManualOverride<T>(state: any = null) {
    return await firstValueFrom(
      this.httpClient.post<T>(
        `${this.apiUrl}/temperature/setHumidifierManualOverride`,
        state
      )
    );
  }

  async setIrrigationSystemSettings<T>(settings: any) {
    return await firstValueFrom(
      this.httpClient.post<T>(
        `${this.apiUrl}/irrigation/setIrrigationControlSettings`,
        settings
      )
    );
  }

  async setTemperatureControlSystemSettings<T>(settings: any) {
    return await firstValueFrom(
      this.httpClient.post<T>(
        `${this.apiUrl}/temperature/setTemperatureControlSettings`,
        settings
      )
    );
  }
}
