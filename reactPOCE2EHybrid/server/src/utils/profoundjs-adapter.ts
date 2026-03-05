/**
 * Profound.js Adapter
 * Handles communication with IBM i programs through Profound.js runtime
 * Includes mock mode for development without IBM i connection
 */

import profoundJSConfig from '../config/profoundjs.config';
import { profoundJSMockData } from './profoundjs-mock-data';

export interface ProgramParameter {
  name: string;
  type: 'char' | 'packed' | 'zoned' | 'integer' | 'date' | 'time';
  length?: number;
  decimals?: number;
  value: any;
  io: 'input' | 'output' | 'both';
}

export interface ProgramCallResult {
  success: boolean;
  parameters: ProgramParameter[];
  messages?: string[];
  error?: string;
  executionTime?: number;
}

export class ProfoundJSAdapter {
  private profoundJS: any = null;
  private mockMode: boolean;

  constructor() {
    this.mockMode = profoundJSConfig.mock.enabled || !profoundJSConfig.enabled;
    
    if (!this.mockMode) {
      this.initializeProfoundJS();
    } else {
      console.log('⚠️  Profound.js running in MOCK MODE (no IBM i connection)');
    }
  }

  /**
   * Initialize Profound.js runtime
   */
  private async initializeProfoundJS(): Promise<void> {
    try {
      // Dynamically import Profound.js (only if enabled)
      // Note: This would be the actual Profound.js module in production
      // const profoundjs = require('profoundjs');
      // this.profoundJS = profoundjs;
      
      console.log('✅ Profound.js runtime initialized');
    } catch (error) {
      console.warn('⚠️  Profound.js not available, falling back to mock mode');
      this.mockMode = true;
    }
  }

  /**
   * Check if Profound.js is available
   */
  isAvailable(): boolean {
    return !this.mockMode && this.profoundJS !== null;
  }

  /**
   * Call IBM i program through Profound.js
   */
  async callProgram(
    programName: string,
    library: string,
    parameters: ProgramParameter[]
  ): Promise<ProgramCallResult> {
    const startTime = Date.now();

    console.log(`📞 Calling IBM i program: ${library}/${programName}`);
    console.log(`   Parameters: ${JSON.stringify(parameters.map(p => ({ name: p.name, value: p.value })))}`);

    if (this.mockMode) {
      return await this.callProgramMock(programName, library, parameters, startTime);
    }

    try {
      // Real Profound.js program call
      const result = await this.callProgramReal(programName, library, parameters);
      
      const executionTime = Date.now() - startTime;
      console.log(`✅ Program call completed in ${executionTime}ms`);

      return {
        success: true,
        parameters: result.parameters,
        messages: result.messages,
        executionTime
      };
    } catch (error) {
      console.error(`❌ Program call failed:`, error);
      return {
        success: false,
        parameters: [],
        error: error instanceof Error ? error.message : 'Unknown error',
        executionTime: Date.now() - startTime
      };
    }
  }

  /**
   * Real Profound.js program call (when connected to IBM i)
   */
  private async callProgramReal(
    programName: string,
    library: string,
    parameters: ProgramParameter[]
  ): Promise<any> {
    if (!this.profoundJS) {
      throw new Error('Profound.js not initialized');
    }

    // Convert parameters to Profound.js format
    const pgmParams = parameters.map(p => ({
      type: this.mapParameterType(p.type),
      length: p.length || 0,
      decimals: p.decimals || 0,
      value: p.value,
      varying: false
    }));

    // Call IBM i program
    return new Promise((resolve, reject) => {
      this.profoundJS.call(
        `${library}/${programName}`,
        pgmParams,
        (err: any, result: any) => {
          if (err) {
            reject(err);
          } else {
            // Map result back to our format
            const mappedParams = parameters.map((p, index) => ({
              ...p,
              value: result.parameters[index]
            }));
            
            resolve({
              parameters: mappedParams,
              messages: result.messages || []
            });
          }
        }
      );
    });
  }

  /**
   * Mock program call (for development without IBM i)
   */
  private async callProgramMock(
    programName: string,
    library: string,
    parameters: ProgramParameter[],
    startTime: number
  ): Promise<ProgramCallResult> {
    // Simulate network delay
    await this.delay(profoundJSConfig.mock.delay);

    // Get mock data for this program
    const mockData = profoundJSMockData.getProgramMockData(programName, parameters);

    const executionTime = Date.now() - startTime;
    console.log(`✅ [MOCK] Program call completed in ${executionTime}ms`);

    return {
      success: true,
      parameters: mockData.parameters,
      messages: mockData.messages,
      executionTime
    };
  }

  /**
   * Create Profound.js session
   */
  async createSession(req: any): Promise<any> {
    if (this.mockMode) {
      console.log('✅ [MOCK] Session created');
      return {
        id: 'mock-session-' + Date.now(),
        user: profoundJSConfig.ibmi.user,
        library: profoundJSConfig.ibmi.library
      };
    }

    if (!this.profoundJS) {
      throw new Error('Profound.js not available');
    }

    try {
      const session = await this.profoundJS.session.create({
        host: profoundJSConfig.ibmi.host,
        port: profoundJSConfig.ibmi.port,
        user: profoundJSConfig.ibmi.user,
        password: profoundJSConfig.ibmi.password
      });

      req.session.profoundjs = session;
      console.log('✅ Profound.js session created');
      return session;
    } catch (error) {
      console.error('❌ Error creating Profound.js session:', error);
      throw error;
    }
  }

  /**
   * Close Profound.js session
   */
  async closeSession(req: any): Promise<void> {
    if (this.mockMode) {
      console.log('✅ [MOCK] Session closed');
      return;
    }

    if (req.session?.profoundjs) {
      await req.session.profoundjs.close();
      delete req.session.profoundjs;
      console.log('✅ Profound.js session closed');
    }
  }

  /**
   * Map parameter type to Profound.js type
   */
  private mapParameterType(type: string): string {
    const typeMap: { [key: string]: string } = {
      'char': 'char',
      'packed': 'packed',
      'zoned': 'zoned',
      'integer': 'integer',
      'date': 'date',
      'time': 'time'
    };
    return typeMap[type] || 'char';
  }

  /**
   * Delay helper for mock mode
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Export singleton instance
export const profoundJSAdapter = new ProfoundJSAdapter();

