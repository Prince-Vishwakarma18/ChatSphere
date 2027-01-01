import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { Toaster } from 'react-hot-toast';
import SocketProvider from './context/SocketContext.jsx';
import { Provider } from "react-redux";
import { store, persistor } from './store/reduxStore.js';
import { PersistGate } from 'redux-persist/integration/react';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SocketProvider>
            <App />
            <Toaster position="top-center" reverseOrder={false} />
        </SocketProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
);
