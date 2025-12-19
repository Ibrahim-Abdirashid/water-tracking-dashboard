import React from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import RightSidebar from './components/RightSidebar';

function App() {
  return (
    <Layout>
      <div className="flex gap-8 h-full">
        <div className="flex-1 flex flex-col gap-6">
          <Dashboard />
        </div>
        <div className="w-96 hidden xl:block">
          <RightSidebar />
        </div>
      </div>
    </Layout>
  );
}

export default App;
