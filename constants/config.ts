// App configuration
export const APP_CONFIG = {
  name: 'TOW IT',
  tagline: 'Roadside Rescue, Anytime.',
  version: '1.0.0',
  apiBaseUrl: 'https://api.towit.mock', // Mock API
  emergencyNumber: '1122', // Pakistan emergency number (Rescue 1122)
  policeNumber: '15',
  ambulanceNumber: '115',
  mockApiDelay: { min: 300, max: 800 }, // ms
};

export const STORAGE_KEYS = {
  authToken: 'auth_token',
  userProfile: 'user_profile',
  vehicles: 'user_vehicles',
  onboardingComplete: 'onboarding_complete',
  themeMode: 'theme_mode',
  serviceHistory: 'service_history',
  emergencyContacts: 'emergency_contacts',
};
