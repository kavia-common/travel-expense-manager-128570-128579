import React, { useMemo, useState } from 'react';
import './App.css';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import GroupSplit from './components/GroupSplit';
import Summary from './components/Summary';
import TripSettings from './components/TripSettings';
import AddTripModal from './components/AddTripModal';
import { MOBILE_BREAKPOINT } from './theme';

// PUBLIC_INTERFACE
function App() {
  /** Root app renders provider and main layout. */
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

function AppShell() {
  const { loading, currentTrip } = useApp();
  const [route, setRoute] = useState('dashboard');
  const [modalOpen, setModalOpen] = useState(false);

  const Content = useMemo(() => {
    switch (route) {
      case 'dashboard':
        return (<>
          <Dashboard />
          <ExpenseForm />
          <ExpenseList />
        </>);
      case 'expenses':
        return (<>
          <ExpenseForm />
          <ExpenseList />
        </>);
      case 'group':
        return <GroupSplit />;
      case 'summary':
        return <Summary />;
      case 'settings':
        return <TripSettings />;
      default:
        return null;
    }
  }, [route]);

  if (loading) {
    return (
      <div style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}>
        <div>Loading Trip Tracker…</div>
      </div>
    );
  }

  return (
    <div>
      <Header onAddTrip={() => setModalOpen(true)} />
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 0, maxWidth: 1200, margin: '0 auto' }}>
        <Sidebar current={route} onNavigate={setRoute} />
        <main style={{ padding: 16 }}>
          {!currentTrip ? (
            <div style={{ padding: 16, color: '#6b7280' }}>Create your first trip to get started.</div>
          ) : (
            Content
          )}
        </main>
      </div>
      <AddTripModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <style>{`
        @media (max-width: ${MOBILE_BREAKPOINT}px) {
          .layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

export default App;
