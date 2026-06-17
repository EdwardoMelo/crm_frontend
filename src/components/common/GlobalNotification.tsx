import { Alert, Snackbar } from '@mui/material';
import { hideNotification } from '@store/slices/notification/notificationSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';

export function GlobalNotification() {
  const dispatch = useAppDispatch();
  const { open, message, severity } = useAppSelector((state) => state.notification);

  return (
    <Snackbar
      open={open}
      autoHideDuration={5000}
      onClose={() => dispatch(hideNotification())}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
      <Alert
        onClose={() => dispatch(hideNotification())}
        severity={severity}
        variant="filled"
        sx={{ width: '100%' }}
      >
        {message}
      </Alert>
    </Snackbar>
  );
}
