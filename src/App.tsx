import { CssBaseline, ThemeProvider } from '@mui/material';
import { GlobalNotification } from '@components/common/GlobalNotification';
import { AppRoutes } from '@routes/AppRoutes';
import { store } from '@store/index';
import theme from '@theme/theme';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <AppRoutes />
          <GlobalNotification />
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
