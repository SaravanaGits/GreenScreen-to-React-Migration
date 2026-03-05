/**
 * Profound UI JSON Parser
 * Parses Profound UI JSON files and extracts screen metadata
 */

export interface ProfoundUIField {
  id: string;
  fieldType: string;
  value?: string;
  label?: string;
  dataType?: string;
  length?: number;
  required?: boolean;
  readOnly?: boolean;
  row?: number;
  column?: number;
  validValues?: string[];
}

export interface ProfoundUIGrid {
  id: string;
  columns: Array<{
    name: string;
    heading: string;
    dataType: string;
    width?: number;
  }>;
  sortable?: boolean;
  filterable?: boolean;
  pageable?: boolean;
}

export interface ProfoundUIScreen {
  screenName: string;
  screenTitle: string;
  fields: ProfoundUIField[];
  grids: ProfoundUIGrid[];
  buttons: Array<{
    id: string;
    label: string;
    action: string;
  }>;
  metadata: {
    database?: string;
    table?: string;
    primaryKey?: string;
  };
}

export class ProfoundUIParser {
  /**
   * Parse Profound UI JSON file
   */
  static parseJSON(jsonData: any): ProfoundUIScreen {
    const screen: ProfoundUIScreen = {
      screenName: jsonData.screenName || 'UnknownScreen',
      screenTitle: jsonData.screenTitle || 'Untitled Screen',
      fields: [],
      grids: [],
      buttons: [],
      metadata: {}
    };

    // Parse screen metadata
    if (jsonData.metadata) {
      screen.metadata = {
        database: jsonData.metadata.database,
        table: jsonData.metadata.table,
        primaryKey: jsonData.metadata.primaryKey
      };
    }

    // Parse fields
    if (jsonData.items && Array.isArray(jsonData.items)) {
      jsonData.items.forEach((item: any) => {
        if (item.field) {
          screen.fields.push(this.parseField(item));
        } else if (item.grid) {
          screen.grids.push(this.parseGrid(item));
        } else if (item.button) {
          screen.buttons.push(this.parseButton(item));
        }
      });
    }

    return screen;
  }

  /**
   * Parse individual field
   */
  private static parseField(item: any): ProfoundUIField {
    return {
      id: item.field.id || item.field.name,
      fieldType: item.field.fieldType || 'textbox',
      value: item.field.value,
      label: item.field.label,
      dataType: item.field.dataType || 'char',
      length: item.field.length,
      required: item.field.required === true,
      readOnly: item.field.readOnly === true,
      row: item.field.row,
      column: item.field.column,
      validValues: item.field.validValues
    };
  }

  /**
   * Parse grid
   */
  private static parseGrid(item: any): ProfoundUIGrid {
    const columns = item.grid.columns?.map((col: any) => ({
      name: col.name,
      heading: col.heading || col.name,
      dataType: col.dataType || 'char',
      width: col.width
    })) || [];

    return {
      id: item.grid.id || 'grid1',
      columns,
      sortable: item.grid.sortable !== false,
      filterable: item.grid.filterable === true,
      pageable: item.grid.pageable !== false
    };
  }

  /**
   * Parse button
   */
  private static parseButton(item: any): any {
    return {
      id: item.button.id || item.button.name,
      label: item.button.label || item.button.value,
      action: item.button.action || 'submit'
    };
  }

  /**
   * Extract database schema from Profound UI JSON
   */
  static extractDatabaseSchema(screen: ProfoundUIScreen): {
    tableName: string;
    columns: Array<{ name: string; type: string; length?: number; required: boolean }>;
  } {
    const tableName = screen.metadata.table || screen.screenName.toUpperCase();
    const columns = screen.fields.map(field => ({
      name: field.id.toUpperCase(),
      type: this.mapDataType(field.dataType || 'char'),
      length: field.length,
      required: field.required || false
    }));

    return { tableName, columns };
  }

  /**
   * Map Profound UI data types to database types
   */
  private static mapDataType(profoundType: string): string {
    const typeMap: { [key: string]: string } = {
      'char': 'TEXT',
      'varchar': 'TEXT',
      'packed': 'REAL',
      'zoned': 'REAL',
      'integer': 'INTEGER',
      'date': 'TEXT',
      'time': 'TEXT',
      'timestamp': 'TEXT'
    };

    return typeMap[profoundType.toLowerCase()] || 'TEXT';
  }
}

