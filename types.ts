
export enum SafetyLevel {
  SAFE = 'SAFE',
  WARNING = 'WARNING',
  DANGER = 'DANGER',
  CRITICAL = 'CRITICAL'
}

export interface SensorData {
  voltage: number;
  current: number;
  frequency: number;
  temperature: number;
  leakage: number;
  timestamp: string;
}

export interface AlertEvent {
  id: string;
  timestamp: string;
  type: string;
  severity: SafetyLevel;
  message: string;
  resolved: boolean;
}

export interface SmartInsight {
  analysis: string;
  recommendations: string[];
  safetyScore: number;
  riskFactors: string[];
}

export type DeviceCategory = 'Home' | 'Commercial' | 'Industrial';

export interface Device {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'offline';
  lastSeen: string;
  loadType: string;
  category: DeviceCategory;
}
