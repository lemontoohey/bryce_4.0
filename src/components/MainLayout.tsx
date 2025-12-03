import React from 'react';
import { CreatePalette } from './UI/CreatePalette';
import { EditPalette } from './UI/EditPalette';
import './MainLayout.css';

interface MainLayoutProps {
  children: React.ReactNode;
}

/**
 * MainLayout - The fixed-aspect application window frame
 * Mimics the Bryce 4.0 interface with a heavy dashboard frame around the viewport
 */
export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="bryce-app-window">
      {/* Top Toolbar Area */}
      <div className="bryce-toolbar-top">
        <div className="bryce-title-bar">
          <span className="bryce-app-title">Bryce.40</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bryce-main-content">
        {/* Left Palette Area */}
        <div className="bryce-palette-left">
          <CreatePalette />
        </div>

        {/* Central Viewport Area */}
        <div className="bryce-viewport-container">
          <div className="bryce-viewport-frame">
            {children}
          </div>
        </div>

        {/* Right Palette Area */}
        <div className="bryce-palette-right">
          <EditPalette />
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="bryce-status-bar">
        <span className="bryce-status-text">Ready</span>
      </div>
    </div>
  );
};

