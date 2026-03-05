# Profound.js & IBM i Integration Guide

## Overview

This guide explains how reactPOCE2EHybrid integrates with IBM i programs through Profound.js runtime, including mock mode for development without IBM i access.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│ React Frontend (Port 3000)                                  │
│   - User interacts with UI                                  │
│   - Sends API requests to Express backend                   │
└─────────────────────┬───────────────────────────────────────┘
                      │ HTTP/REST
                      ▼
┌─────────────────────────────────────────────────────────────┐
│ Express Backend (Port 3001)                                 │
│   ┌─────────────────────────────────────────────────────┐   │
│   │ Customer Controller                                 │   │
│   │   - Receives API request                            │   │
│   │   - Prepares program parameters                     │   │
│   │   - Calls profoundJSAdapter.callProgram()           │   │
│   └─────────────────┬───────────────────────────────────┘   │
│                     │                                        │
│   ┌─────────────────▼───────────────────────────────────┐   │
│   │ Profound.js Adapter                                 │   │
│   │   - Checks if mock mode or real mode                │   │
│   │   - Routes to appropriate handler                   │   │
│   └─────────────────┬───────────────────────────────────┘   │
│                     │                                        │
│         ┌───────────┴───────────┐                            │
│         │                       │                            │
│         ▼                       ▼                            │
│   ┌─────────────┐         ┌─────────────────┐               │
│   │ MOCK MODE   │         │ REAL MODE       │               │
│   │ (Dev)       │         │ (Production)    │               │
│   └──────┬──────┘         └────────┬────────┘               │
│          │                         │                         │
│          ▼                         ▼                         │
│   ┌─────────────────┐       ┌──────────────────┐            │
│   │ Mock Data       │       │ Profound.js      │            │
│   │ Provider        │       │ Runtime          │            │
│   │ - Returns       │       │ - Connects to    │            │
│   │   hardcoded     │       │   IBM i          │            │
│   │   responses     │       │ - Calls RPG/     │            │
│   │ - Simulates     │       │   COBOL programs │            │
│   │   500ms delay   │       │ - Returns data   │            │
│   └─────────────────┘       └────────┬─────────┘            │
│                                      │                       │
└──────────────────────────────────────┼───────────────────────┘
                                       │ TCP/IP
                                       ▼
                             ┌──────────────────┐
                             │ IBM i System     │
                             │   - RPG Programs │
                             │   - DB2 Database │
                             │   - Business     │
                             │     Logic        │
                             └──────────────────┘
```

---

## Configuration

### Environment Variables

**server/.env**

```bash
# Profound.js Configuration
PROFOUNDJS_ENABLED=false              # Set to 'true' when IBM i is available
PROFOUNDJS_MOCK_MODE=true             # Set to 'false' in production
PROFOUNDJS_PORT=8081
PROFOUNDJS_PATH=/profoundjs

# IBM i Connection
IBMI_HOST=ibmi.company.com            # Your IBM i hostname
IBMI_PORT=8470                        # Profound.js port on IBM i
IBMI_USER=ibmiuser                    # IBM i username
IBMI_PASSWORD=ibmipassword            # IBM i password
IBMI_LIBRARY=MYLIB                    # Default library for programs

# Program Call Settings
PROGRAM_CALL_TIMEOUT=30000            # 30 seconds
PROGRAM_CALL_RETRY=3                  # Retry 3 times on failure
PROGRAM_CALL_RETRY_DELAY=1000         # 1 second between retries

# Mock Mode Settings
MOCK_DELAY=500                        # Simulate 500ms network delay
```

---

## Mock Mode vs Real Mode

### Mock Mode (Development)

**When to use:**
- Local development without IBM i access
- Testing UI without backend dependencies
- Rapid prototyping
- CI/CD pipelines

**Features:**
- Returns hardcoded realistic data
- Simulates network delay (500ms)
- No IBM i connection required
- Logs show `[MOCK]` prefix

**Example Output:**
```
📞 Calling IBM i program: MYLIB/CUSTINQPGM
   Parameters: [{"name":"CUSTNO","value":"123456"}]
✅ [MOCK] Program call completed in 502ms
```

### Real Mode (Production)

**When to use:**
- Production environment
- Integration testing with real IBM i
- UAT (User Acceptance Testing)
- Performance testing

**Features:**
- Connects to actual IBM i system
- Calls real RPG/COBOL programs
- Returns live data from DB2
- Full error handling and retry logic

**Example Output:**
```
📞 Calling IBM i program: MYLIB/CUSTINQPGM
   Parameters: [{"name":"CUSTNO","value":"123456"}]
✅ Program call completed in 1250ms
```

---

## How to Call IBM i Programs

### Step 1: Define Program Parameters

```typescript
import { ProgramParameter } from '../utils/profoundjs-adapter';

const parameters: ProgramParameter[] = [
  {
    name: 'CUSTNO',           // Parameter name (matches RPG program)
    type: 'char',             // Data type
    length: 6,                // Field length
    value: '123456',          // Input value
    io: 'both'                // Input/Output/Both
  },
  {
    name: 'NAME',
    type: 'char',
    length: 30,
    value: '',                // Empty for output parameters
    io: 'output'
  },
  {
    name: 'BALANCE',
    type: 'packed',           // Packed decimal
    length: 11,
    decimals: 2,
    value: 0,
    io: 'output'
  }
];
```

### Step 2: Call the Program

```typescript
import { profoundJSAdapter } from '../utils/profoundjs-adapter';
import profoundJSConfig from '../config/profoundjs.config';

const result = await profoundJSAdapter.callProgram(
  'CUSTINQPGM',                      // Program name
  profoundJSConfig.ibmi.library,     // Library (e.g., 'MYLIB')
  parameters                         // Parameters array
);
```

### Step 3: Handle the Response

```typescript
if (!result.success) {
  // Handle error
  console.error('Program call failed:', result.error);
  return;
}

// Extract output parameters
const customerName = result.parameters.find(p => p.name === 'NAME')?.value.trim();
const balance = result.parameters.find(p => p.name === 'BALANCE')?.value;

console.log(`Customer: ${customerName}, Balance: $${balance}`);
```

---

## Supported Data Types

| Type      | Description           | Example Usage                    |
|-----------|-----------------------|----------------------------------|
| `char`    | Character field       | Names, addresses, codes          |
| `varchar` | Variable char         | Long text fields                 |
| `packed`  | Packed decimal        | Currency, amounts                |
| `zoned`   | Zoned decimal         | Numeric fields                   |
| `integer` | Integer               | Counts, IDs                      |
| `date`    | Date field            | Order dates, birth dates         |
| `time`    | Time field            | Timestamps                       |

---

## Mock Data Customization

### Adding Mock Data for New Programs

Edit `server/src/utils/profoundjs-mock-data.ts`:

```typescript
getProgramMockData(programName: string, inputParams: ProgramParameter[]): MockProgramResponse {
  const upperProgramName = programName.toUpperCase();

  switch (upperProgramName) {
    case 'MYPROGRAM':
      return this.mockMyProgram(inputParams);
    
    // ... other programs
  }
}

private mockMyProgram(inputParams: ProgramParameter[]): MockProgramResponse {
  const inputValue = inputParams.find(p => p.name === 'INPUT1')?.value;

  return {
    parameters: [
      { name: 'INPUT1', type: 'char', length: 10, value: inputValue, io: 'both' },
      { name: 'OUTPUT1', type: 'char', length: 50, value: 'Mock response', io: 'output' }
    ],
    messages: ['Program executed successfully']
  };
}
```

---

## Example: Customer Inquiry

### IBM i RPG Program (CUSTINQPGM)

```rpg
     D CUSTNO          S              6A
     D NAME            S             30A
     D ADDRESS         S             30A
     D BALANCE         S             11P 2
     
     C     *ENTRY        PLIST
     C                   PARM                    CUSTNO
     C                   PARM                    NAME
     C                   PARM                    ADDRESS
     C                   PARM                    BALANCE
     
     C     CUSTNO        CHAIN     CUSTMAST
     C                   IF        %FOUND
     C                   EVAL      NAME = CMNAME
     C                   EVAL      ADDRESS = CMADDR
     C                   EVAL      BALANCE = CMBAL
     C                   ENDIF
     
     C                   RETURN
```

### React/Node.js Call

```typescript
// Controller
async getCustomer(req: Request, res: Response) {
  const { customerNumber } = req.params;

  const parameters: ProgramParameter[] = [
    { name: 'CUSTNO', type: 'char', length: 6, value: customerNumber, io: 'both' },
    { name: 'NAME', type: 'char', length: 30, value: '', io: 'output' },
    { name: 'ADDRESS', type: 'char', length: 30, value: '', io: 'output' },
    { name: 'BALANCE', type: 'packed', length: 11, decimals: 2, value: 0, io: 'output' }
  ];

  const result = await profoundJSAdapter.callProgram('CUSTINQPGM', 'MYLIB', parameters);

  res.json({
    customerNumber: result.parameters[0].value,
    name: result.parameters[1].value.trim(),
    address: result.parameters[2].value.trim(),
    balance: result.parameters[3].value
  });
}
```

---

## Testing

### Test with Mock Data

```powershell
# Ensure mock mode is enabled
# server/.env: PROFOUNDJS_MOCK_MODE=true

# Start server
npm run dev

# Test customer inquiry
curl http://localhost:3001/api/customers/123456
```

**Response:**
```json
{
  "success": true,
  "data": {
    "customerNumber": "123456",
    "name": "ACME Corporation",
    "address": "123 Main Street",
    "balance": 12500.50
  },
  "mockMode": true,
  "executionTime": 502
}
```

### Test with Real IBM i

```powershell
# Update server/.env
# PROFOUNDJS_ENABLED=true
# PROFOUNDJS_MOCK_MODE=false
# IBMI_HOST=your-ibmi-hostname
# IBMI_USER=your-username
# IBMI_PASSWORD=your-password

# Restart server
npm run dev

# Test customer inquiry
curl http://localhost:3001/api/customers/123456
```

---

## Troubleshooting

### Issue: "Profound.js not available"

**Solution:** This is normal in development. Mock mode will be used automatically.

### Issue: Connection timeout to IBM i

**Solution:**
1. Check IBM i hostname and port
2. Verify firewall rules
3. Confirm Profound.js is running on IBM i
4. Check credentials

### Issue: Program not found

**Solution:**
1. Verify program exists in library
2. Check library name in .env
3. Ensure user has authority to program

---

## Production Deployment

### Checklist

- [ ] Set `PROFOUNDJS_ENABLED=true`
- [ ] Set `PROFOUNDJS_MOCK_MODE=false`
- [ ] Configure correct IBM i hostname
- [ ] Use secure credentials (not hardcoded)
- [ ] Test all program calls
- [ ] Monitor performance
- [ ] Set up error logging

---

## Best Practices

1. **Always handle errors gracefully**
2. **Trim character output** (IBM i pads with spaces)
3. **Validate input before calling programs**
4. **Use connection pooling** for performance
5. **Log all program calls** for debugging
6. **Test with mock data first**
7. **Document parameter mappings**

---

**For more information, see:**
- [Developer Daily Migration Guide](DEVELOPER_DAILY_MIGRATION_GUIDE.md)
- [API Documentation](API_DOCUMENTATION.md)


