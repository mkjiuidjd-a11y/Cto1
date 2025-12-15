import Constants from 'expo-constants';
import { 
  SUPABASE_URL, 
  SUPABASE_ANON_KEY, 
  GEMINI_API_KEY, 
  TURN_USERNAME, 
  TURN_CREDENTIAL 
} from '@env';

// eslint-disable-next-line no-var
declare var __DEV__: boolean;

export const envConfig = {
  supabase: {
    url: SUPABASE_URL || Constants.expoConfig?.extra?.supabaseUrl || '',
    anonKey: SUPABASE_ANON_KEY || Constants.expoConfig?.extra?.supabaseAnonKey || '',
  },
  gemini: {
    apiKey: GEMINI_API_KEY || Constants.expoConfig?.extra?.geminiApiKey || '',
  },
  webrtc: {
    turnUsername: TURN_USERNAME || Constants.expoConfig?.extra?.turnUsername || '',
    turnCredential: TURN_CREDENTIAL || Constants.expoConfig?.extra?.turnCredential || '',
  },
};

// eslint-disable-next-line no-undef
export const isDevelopment = typeof __DEV__ !== 'undefined' ? __DEV__ : false;
// eslint-disable-next-line no-undef
export const isProduction = !isDevelopment;