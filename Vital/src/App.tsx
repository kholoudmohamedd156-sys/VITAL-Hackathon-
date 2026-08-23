import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { BathroomSettings } from './pages/BathroomSettings';
import { Dashboard } from './pages/Dashboard';
import { EmergencyContacts } from './pages/EmergencyContacts';
import { ForgotPassword } from './pages/ForgotPassword';
import { GasHeater } from './pages/GasHeater';
import { Login } from './pages/Login';
import { MedicalProfile } from './pages/MedicalProfile';
import { SensorHistory } from './pages/SensorHistory';
import { SignUp } from './pages/SignUp';
import { SystemHealth } from './pages/SystemHealth';
import { UserProfile } from './pages/UserProfile';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/history" element={<SensorHistory />} />
          <Route path="/contacts" element={<EmergencyContacts />} />
          <Route path="/medical" element={<MedicalProfile />} />
          <Route path="/settings" element={<BathroomSettings />} />
          <Route path="/heater" element={<GasHeater />} />
          <Route path="/system" element={<SystemHealth />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="*" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>);

}