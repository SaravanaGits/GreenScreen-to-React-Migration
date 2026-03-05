/**
 * Profound.js Configuration
 * Configuration for Profound.js integration (for production use)
 */

export const profoundJSConfig = {
  // Profound.js server configuration
  enabled: process.env.PROFOUNDJS_ENABLED === 'true',
  port: parseInt(process.env.PROFOUNDJS_PORT || '8081'),
  path: process.env.PROFOUNDJS_PATH || '/profoundjs',
  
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
    user: process.env.IBMI_USER || 'ibmiuser',
    password: process.env.IBMI_PASSWORD || 'ibmipassword',
    library: process.env.IBMI_LIBRARY || 'MYLIB'
  },

  // Module paths
  modules: {
    screens: process.env.PROFOUNDJS_SCREENS_PATH || '/profoundui/userdata/screens',
    programs: process.env.PROFOUNDJS_PROGRAMS_PATH || '/profoundui/userdata/programs'
  }
};

/**
 * Check if Profound.js is configured and enabled
 */
export const isProfoundJSEnabled = (): boolean => {
  return profoundJSConfig.enabled && 
         !!profoundJSConfig.ibmi.host && 
         !!profoundJSConfig.ibmi.user;
};

