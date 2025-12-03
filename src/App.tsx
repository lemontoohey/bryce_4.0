import React from 'react';
import { MainLayout } from './components/MainLayout';
import { BryceViewport } from './components/Viewport/BryceViewport';
import './App.css';

function App() {
  return (
    <MainLayout>
      <BryceViewport />
    </MainLayout>
  );
}

export default App;
