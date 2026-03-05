/**
 * Profound.js Adapter
 * Adapter layer for Profound.js integration
 * Provides abstraction for calling IBM i programs through Profound.js
 */

import { profoundJSConfig, isProfoundJSEnabled } from '../config/profoundjs.config';

export class ProfoundJSAdapter {
  private profoundJS: any = null;

  constructor() {
    if (isProfoundJSEnabled()) {
      this.initializeProfoundJS();
    }
  }

  /**
   * Initialize Profound.js connection
   */
  private async initializeProfoundJS(): Promise<void> => {
    try {
      // Dynamically import profoundjs (only if enabled)
      const pjs = await import('profoundjs');
      this.profoundJS = pjs;
      console.log('✅ Profound.js initialized');
    } catch (error) {
      console.warn('⚠️  Profound.js not available:', error);
      this.profoundJS = null;
    }
  }

  /**
   * Check if Profound.js is available
   */
  isAvailable(): boolean {
    return this.profoundJS !== null && isProfoundJSEnabled();
  }

  /**
   * Call IBM i program through Profound.js
   */
  async callProgram(
    programName: string,
    library: string,
    parameters: any[]
  ): Promise<any> {
    if (!this.isAvailable()) {
      throw new Error('Profound.js is not available or not configured');
    }

    try {
      // Call IBM i program
      const result = await this.profoundJS.call(
        `${library}/${programName}`,
        parameters
      );

      return result;
    } catch (error) {
      console.error(`Error calling program ${programName}:`, error);
      throw error;
    }
  }

  /**
   * Execute SQL query through Profound.js
   */
  async executeSQL(sql: string, params: any[] = []): Promise<any> {
    if (!this.isAvailable()) {
      throw new Error('Profound.js is not available or not configured');
    }

    try {
      const result = await this.profoundJS.query(sql, params);
      return result;
    } catch (error) {
      console.error('Error executing SQL:', error);
      throw error;
    }
  }

  /**
   * Get Profound.js session
   */
  getSession(req: any): any {
    if (!this.isAvailable()) {
      return null;
    }

    return req.session?.profoundjs || null;
  }

  /**
   * Create Profound.js session
   */
  async createSession(req: any): Promise<any> {
    if (!this.isAvailable()) {
      throw new Error('Profound.js is not available or not configured');
    }

    try {
      const session = await this.profoundJS.session.create({
        host: profoundJSConfig.ibmi.host,
        user: profoundJSConfig.ibmi.user,
        password: profoundJSConfig.ibmi.password
      });

      req.session.profoundjs = session;
      return session;
    } catch (error) {
      console.error('Error creating Profound.js session:', error);
      throw error;
    }
  }

  /**
   * Destroy Profound.js session
   */
  async destroySession(req: any): Promise<void> {
    if (!this.isAvailable()) {
      return;
    }

    try {
      const session = this.getSession(req);
      if (session) {
        await session.destroy();
        delete req.session.profoundjs;
      }
    } catch (error) {
      console.error('Error destroying Profound.js session:', error);
    }
  }
}

// Singleton instance
export const profoundJSAdapter = new ProfoundJSAdapter();

