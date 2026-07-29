import React, { useState } from 'react';
import Header from './components/Header';
import LeftPanelForm from './components/LeftPanelForm';
import RightPanelAssistant from './components/RightPanelAssistant';
import ComplaintHistoryModal from './components/ComplaintHistoryModal';
import './App.css';

export default function App() {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  return (
    <div className="qms-app-root">
      <Header onOpenHistory={() => setIsHistoryOpen(true)} />
      
      <main className="qms-main-layout">
        <LeftPanelForm onSaveSuccess={() => {}} />
        <RightPanelAssistant />
      </main>

      <ComplaintHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
      />
    </div>
  );
}
