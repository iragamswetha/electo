
import { SafetyLevel, Device } from './types';

export const INITIAL_DEVICES: Device[] = [
  // Industrial
  { id: 'IND-001', name: 'Main Bus Bar Monitor', location: 'Server Room A', status: 'online', lastSeen: new Date().toISOString(), loadType: 'Critical Infrastructure', category: 'Industrial' },
  { id: 'IND-002', name: 'HVAC Supply Unit', location: 'Roof Terrace', status: 'online', lastSeen: new Date().toISOString(), loadType: 'High Inductive Load', category: 'Industrial' },
  
  // Commercial
  { id: 'COM-101', name: 'Walk-in Freezer Node', location: 'Kitchen Zone', status: 'online', lastSeen: new Date().toISOString(), loadType: 'Refrigeration Cycle', category: 'Commercial' },
  { id: 'COM-102', name: 'Retail LED Matrix', location: 'Showroom', status: 'online', lastSeen: new Date().toISOString(), loadType: 'DC Driver Array', category: 'Commercial' },
  { id: 'COM-103', name: 'Elevator Drive Motor', location: 'Lobby Tower', status: 'offline', lastSeen: new Date(Date.now() - 7200000).toISOString(), loadType: 'Variable Frequency Drive', category: 'Commercial' },
  
  // Home
  { id: 'HOME-201', name: 'Residential EV Charger', location: 'Garage', status: 'online', lastSeen: new Date().toISOString(), loadType: 'High Power Charging', category: 'Home' },
  { id: 'HOME-202', name: 'Smart Refrigerator', location: 'Kitchen', status: 'online', lastSeen: new Date().toISOString(), loadType: 'Compressor Load', category: 'Home' },
  { id: 'HOME-203', name: 'Washing Machine Node', location: 'Laundry Room', status: 'online', lastSeen: new Date().toISOString(), loadType: 'Motor/Heating Load', category: 'Home' },
  { id: 'HOME-204', name: 'Home Solar Inverter', location: 'South Roof', status: 'online', lastSeen: new Date().toISOString(), loadType: 'Power Inversion', category: 'Home' },
];

export const SAFETY_CONFIG = {
  voltageRange: { min: 210, max: 245, nominal: 230 },
  currentLimit: 15.0,
  tempLimit: 65, // Celsius
  leakageLimit: 30, // mA
};

export const MOCK_CHART_DATA = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  voltage: 228 + Math.random() * 5,
  current: 8 + Math.random() * 4,
  temp: 35 + Math.random() * 10,
}));
