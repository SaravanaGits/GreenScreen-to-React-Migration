/**
 * Profound UI JSON Parser
 * Parses Profound UI JSON screen definitions and extracts metadata
 */

export interface ProfoundUIField {
  id: string;
  fieldType: string;
  label?: string;
  dataType?: string;
  length?: number;
  required?: boolean;
  value?: string;
  row?: number;
  column?: number;
}

export interface ProfoundUIGrid {
  id: string;
  numberOfRows?: number;
  columnHeadings?: string[];
  dataArray?: string;
  columns?: ProfoundUIGridColumn[];
}

export interface ProfoundUIGridColumn {
  id: string;
  header: string;
  dataField: string;
  dataType?: string;
  width?: number;
}

export interface ProfoundUIButton {
  id: string;
  value: string;
  responseValue?: string;
  onclick?: string;
}

export interface ProfoundUIScreen {
  screenName: string;
  screenTitle: string;
  recordFormat: string;
  fields: ProfoundUIField[];
  grids: ProfoundUIGrid[];
  buttons: ProfoundUIButton[];
  metadata: {
    exportDate?: string;
    version?: string;
    library?: string;
    file?: string;
  };
}

export class ProfoundUIParser {
  /**
   * Parse Profound UI JSON file
   */
  static parseJSON(jsonData: any): ProfoundUIScreen {
    const screen = jsonData.screen || jsonData;
    
    return {
      screenName: this.extractScreenName(screen),
      screenTitle: this.extractScreenTitle(screen),
      recordFormat: screen['record format name'] || 'UNKNOWN',
      fields: this.extractFields(screen),
      grids: this.extractGrids(screen),
      buttons: this.extractButtons(screen),
      metadata: this.extractMetadata(screen)
    };
  }

  /**
   * Extract screen name from JSON
   */
  private static extractScreenName(screen: any): string {
    return screen.name || screen['record format name'] || 'UnknownScreen';
  }

  /**
   * Extract screen title
   */
  private static extractScreenTitle(screen: any): string {
    return screen.title || screen['screen title'] || 'Untitled Screen';
  }

  /**
   * Extract fields from JSON
   */
  private static extractFields(screen: any): ProfoundUIField[] {
    const items = screen.items || [];
    const fields: ProfoundUIField[] = [];

    for (const item of items) {
      // Skip grids and buttons
      if (item['field type'] === 'grid' || item['field type'] === 'button') {
        continue;
      }

      fields.push({
        id: item.id || `field_${fields.length}`,
        fieldType: item['field type'] || 'textbox',
        label: item['value'] || item['field label'] || '',
        dataType: item['data type'] || 'char',
        length: item.length || 50,
        required: item.required === 'true' || item.required === true,
        value: item['value'] || '',
        row: item.row,
        column: item.col || item.column
      });
    }

    return fields;
  }

  /**
   * Extract grids from JSON
   */
  private static extractGrids(screen: any): ProfoundUIGrid[] {
    const items = screen.items || [];
    const grids: ProfoundUIGrid[] = [];

    for (const item of items) {
      if (item['field type'] === 'grid') {
        grids.push({
          id: item.id || `grid_${grids.length}`,
          numberOfRows: item['number of rows'] || 10,
          columnHeadings: item['column headings'] || [],
          dataArray: item['data array'] || item['dataArray'],
          columns: this.extractGridColumns(item)
        });
      }
    }

    return grids;
  }

  /**
   * Extract grid columns
   */
  private static extractGridColumns(gridItem: any): ProfoundUIGridColumn[] {
    const columns: ProfoundUIGridColumn[] = [];
    const headings = gridItem['column headings'] || [];
    const fields = gridItem.fields || [];

    headings.forEach((heading: string, index: number) => {
      columns.push({
        id: `col_${index}`,
        header: heading,
        dataField: fields[index]?.id || `field_${index}`,
        dataType: fields[index]?.['data type'] || 'char',
        width: fields[index]?.width || 100
      });
    });

    return columns;
  }

  /**
   * Extract buttons from JSON
   */
  private static extractButtons(screen: any): ProfoundUIButton[] {
    const items = screen.items || [];
    const buttons: ProfoundUIButton[] = [];

    for (const item of items) {
      if (item['field type'] === 'button') {
        buttons.push({
          id: item.id || `button_${buttons.length}`,
          value: item.value || 'Button',
          responseValue: item['response'] || item['response value'],
          onclick: item.onclick || item['on click']
        });
      }
    }

    return buttons;
  }

  /**
   * Extract metadata
   */
  private static extractMetadata(screen: any): any {
    return {
      exportDate: screen.exportDate || new Date().toISOString(),
      version: screen.version || '1.0',
      library: screen.library || '',
      file: screen.file || ''
    };
  }
}

