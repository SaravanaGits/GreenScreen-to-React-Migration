/**
 * Profound.js Configuration
 * Configuration for Profound.js runtime and IBM i integration
 */

export const profoundJSConfig = {
  // Profound.js server configuration
  enabled: process.env.PROFOUNDJS_ENABLED === 'true',
  port: parseInt(process.env.PROFOUNDJS_PORT || '8081'),
  path: process.env.PROFOUNDJS_PATH || '/profoundjs',
  
  // Profound.js paths
  screensPath: process.env.PROFOUNDJS_SCREENS_PATH || '/profoundui/userdata/screens',
  programsPath: process.env.PROFOUNDJS_PROGRAMS_PATH || '/profoundui/userdata/programs',
  
  // Session configuration
  session: {
    secret: process.env.SESSION_SECRET || 'profound-session-secret',
    timeout: parseInt(process.env.SESSION_TIMEOUT || '3600'), // 1 hour
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      maxAge: 3600000 // 1 hour
    }
  },

  // IBM i connection (for Profound.js)
  ibmi: {
    host: process.env.IBMI_HOST || 'ibmi.company.com',
    port: parseInt(process.env.IBMI_PORT || '8470'),
    user: process.env.IBMI_USER || 'ibmiuser',
    password: process.env.IBMI_PASSWORD || 'ibmipassword',
    library: process.env.IBMI_LIBRARY || 'MYLIB',
    
    // Connection pool settings
    connectionPool: {
      min: parseInt(process.env.IBMI_POOL_MIN || '2'),
      max: parseInt(process.env.IBMI_POOL_MAX || '10'),
      idleTimeout: parseInt(process.env.IBMI_IDLE_TIMEOUT || '30000')
    }
  },

  // Program call settings
  programCall: {
    timeout: parseInt(process.env.PROGRAM_CALL_TIMEOUT || '30000'), // 30 seconds
    retryAttempts: parseInt(process.env.PROGRAM_CALL_RETRY || '3'),
    retryDelay: parseInt(process.env.PROGRAM_CALL_RETRY_DELAY || '1000')
  },

  // Mock mode (for development without IBM i)
  mock: {
    enabled: process.env.PROFOUNDJS_MOCK_MODE === 'true' || process.env.NODE_ENV === 'development',
    delay: parseInt(process.env.MOCK_DELAY || '500') // Simulate network delay
  }
};

export default profoundJSConfig;

