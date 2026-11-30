import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Sensor } from './sensor';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  sensors: Sensor[] = [
    {
      id: 1,
      name: 'Сенсор Центр',
      district: 'Галицький',
      noiseLevel: 72,
      status: 'active'
    },
    {
      id: 2,
      name: 'Сенсор Сихів',
      district: 'Сихівський',
      noiseLevel: 58,
      status: 'active'
    },
    {
      id: 3,
      name: 'Сенсор Левандівка',
      district: 'Залізничний',
      noiseLevel: 45,
      status: 'inactive'
    }
  ];

  newName = '';
  newDistrict = '';
  newNoiseLevel: number | null = null;

  addSensor(): void {
    const name = this.newName.trim();
    const district = this.newDistrict.trim();

    if (!name || !district || this.newNoiseLevel === null) {
      return;
    }

    const nextId = this.sensors.length > 0
      ? Math.max(...this.sensors.map(sensor => sensor.id)) + 1
      : 1;

    const newSensor: Sensor = {
      id: nextId,
      name: name,
      district: district,
      noiseLevel: this.newNoiseLevel,
      status: 'active'
    };

    this.sensors.push(newSensor);

    this.newName = '';
    this.newDistrict = '';
    this.newNoiseLevel = null;
  }

  deleteSensor(id: number): void {
    this.sensors = this.sensors.filter(
      sensor => sensor.id !== id
    );
  }

  toggleStatus(id: number): void {
    const sensor = this.sensors.find(
      sensor => sensor.id === id
    );

    if (sensor) {
      sensor.status =
        sensor.status === 'active'
          ? 'inactive'
          : 'active';
    }
  }
}