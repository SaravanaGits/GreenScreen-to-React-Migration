# Technical Implementation Guide

## Step 1: Configure reactPOCE2E for Hybrid Mode

### Update `.env` Configuration

<augment_code_snippet path="reactPOCE2E/.env.production" mode="EDIT">
```bash
# ============================================
# PRODUCTION CONFIGURATION
# ============================================

# Backend Mode: hybrid (Profound.js + Express.js)
BACKEND_MODE=hybrid

# Profound.js Backend Configuration
PROFOUNDJS_ENABLED=true
PROFOUNDJS_HOST=ibmi-server.yourcompany.com
PROFOUNDJS_PORT=8081
PROFOUNDJS_PROTOCOL=https

# API Gateway Configuration
API_GATEWAY_PORT=3001
API_GATEWAY_HOST=api.yourcompany.com

# Frontend Configuration
REACT_APP_API_URL=https://api.yourcompany.com
REACT_APP_ENVIRONMENT=production

# Database (Managed by Profound.js - No Direct Access)
DATABASE_MODE=profoundjs_proxy

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRATION=8h
IBM_I_AUTH_ENABLED=true

# Monitoring
ENABLE_LOGGING=true
LOG_LEVEL=info
DATADOG_API_KEY=your-datadog-api-key