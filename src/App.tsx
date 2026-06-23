import { GlobalNotification } from '@components/common/GlobalNotification';
import { AppRoutes } from '@routes/AppRoutes';
import { store } from '@store/index';
import theme from '@theme/theme';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <BrowserRouter>
          <AppRoutes />
          <GlobalNotification />
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
