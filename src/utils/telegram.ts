import WebApp from '@twa-dev/sdk';

// Initialize Telegram WebApp
export const initTelegramApp = () => {
  // Expand app to full height
  WebApp.expand();
  
  // Enable closing confirmation
  WebApp.enableClosingConfirmation();
  
  // Set header color
  WebApp.setHeaderColor('#2481cc');
  
  // Ready
  WebApp.ready();
};

// Get user data
export const getTelegramUser = () => {
  return WebApp.initDataUnsafe.user;
};

// Show alert
export const showAlert = (message: string) => {
  WebApp.showAlert(message);
};

// Show confirm
export const showConfirm = (message: string): Promise<boolean> => {
  return new Promise((resolve) => {
    WebApp.showConfirm(message, resolve);
  });
};

// Close app
export const closeApp = () => {
  WebApp.close();
};

// Haptic feedback
export const hapticFeedback = {
  light: () => WebApp.HapticFeedback.impactOccurred('light'),
  medium: () => WebApp.HapticFeedback.impactOccurred('medium'),
  heavy: () => WebApp.HapticFeedback.impactOccurred('heavy'),
  success: () => WebApp.HapticFeedback.notificationOccurred('success'),
  warning: () => WebApp.HapticFeedback.notificationOccurred('warning'),
  error: () => WebApp.HapticFeedback.notificationOccurred('error'),
};

// Main button
export const mainButton = {
  show: (text: string, onClick: () => void) => {
    WebApp.MainButton.setText(text);
    WebApp.MainButton.show();
    WebApp.MainButton.onClick(onClick);
  },
  
  hide: () => {
    WebApp.MainButton.hide();
    WebApp.MainButton.offClick();
  },
  
  setText: (text: string) => {
    WebApp.MainButton.setText(text);
  },
  
  showProgress: () => {
    WebApp.MainButton.showProgress();
  },
  
  hideProgress: () => {
    WebApp.MainButton.hideProgress();
  },
  
  enable: () => {
    WebApp.MainButton.enable();
  },
  
  disable: () => {
    WebApp.MainButton.disable();
  },
};

// Back button
export const backButton = {
  show: (onClick: () => void) => {
    WebApp.BackButton.show();
    WebApp.BackButton.onClick(onClick);
  },
  
  hide: () => {
    WebApp.BackButton.hide();
    WebApp.BackButton.offClick();
  },
};

// Theme
export const getTheme = () => {
  return WebApp.colorScheme; // 'light' or 'dark'
};

export const getThemeParams = () => {
  return WebApp.themeParams;
};
