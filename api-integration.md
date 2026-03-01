# Beta Pay API Integration

## Overview

Beta Pay provides a comprehensive payment API for integrating instant payments, multi-currency support, and blockchain-powered transactions into your applications.

## Base URL

```
https://api.betapay.com/v1
```

## Authentication

All API requests require authentication using an API key:

```
Authorization: Bearer YOUR_API_KEY
```

## Payment Methods API

### Create Payment

**POST** `/payments/create`

Create a new payment transaction.

```json
{
  "amount": 100.00,
  "currency": "USD",
  "payment_method": "mobile_money",
  "provider": "mtn_money",
  "recipient": {
    "id": "user_123",
    "phone": "+237123456789"
  },
  "metadata": {
    "order_id": "order_456"
  }
}
```

**Response:**

```json
{
  "payment_id": "pay_abc123",
  "status": "pending",
  "created_at": "2026-02-21T10:30:00Z",
  "estimated_completion": "instant"
}
```

### Payment Methods Supported

- **Bank Transfer**: `bank_transfer`
- **Mobile Money**: 
  - MTN Mobile Money: `mtn_money`
  - Orange Money: `orange_money`
  - Vodafone Cash: `vodafone_cash`
- **Cryptocurrency**:
  - Bitcoin: `btc`
  - Ethereum: `eth`
  - USDT: `usdt`
- **Credit/Debit Cards**: `card`

## Currency Exchange API

### Get Exchange Rate

**GET** `/exchange/rate?from=USD&to=EUR`

Get real-time exchange rate between two currencies.

**Response:**

```json
{
  "from": "USD",
  "to": "EUR",
  "rate": 0.9050,
  "timestamp": "2026-02-21T10:30:00Z",
  "blockchain_verified": true
}
```

### Execute Exchange

**POST** `/exchange/execute`

Execute a currency exchange transaction.

```json
{
  "from_currency": "USD",
  "to_currency": "EUR",
  "amount": 100.00,
  "user_id": "user_123"
}
```

## Merchant Integration API

### Create Merchant Account

**POST** `/merchant/register`

Register as a merchant to accept Beta Pay payments.

```json
{
  "business_name": "My Store",
  "business_type": "retail",
  "country": "CM",
  "payment_methods": ["mobile_money", "bank_transfer", "crypto"]
}
```

### Process Payment

**POST** `/merchant/payment`

Process a customer payment.

```json
{
  "merchant_id": "merchant_123",
  "amount": 50.00,
  "currency": "XAF",
  "payment_method": "mtn_money",
  "customer_phone": "+237123456789"
}
```

## Webhook Events

Beta Pay sends webhook notifications for important events:

### Payment Completed

```json
{
  "event": "payment.completed",
  "payment_id": "pay_abc123",
  "amount": 100.00,
  "currency": "USD",
  "timestamp": "2026-02-21T10:30:00Z"
}
```

### Suspicious Activity Detected

```json
{
  "event": "security.alert",
  "user_id": "user_123",
  "alert_type": "suspicious_login",
  "details": {
    "ip_address": "192.168.1.1",
    "location": "Unknown location"
  },
  "timestamp": "2026-02-21T10:30:00Z"
}
```

## Security Features

### Two-Factor Authentication

Enable 2FA for enhanced security:

**POST** `/security/2fa/enable`

```json
{
  "user_id": "user_123",
  "method": "sms",
  "phone": "+237123456789"
}
```

### Transaction Monitoring

All transactions are automatically monitored for suspicious activity. The system uses machine learning to detect:

- Unusual transaction patterns
- Geographic anomalies
- Multiple failed authentication attempts
- High-value transactions

## Regional Support

Beta Pay supports multiple regions with localized payment methods:

### Africa
- XAF, XOF, NGN, KES, ZAR
- MTN, Orange, Vodafone mobile money
- Bank transfers (local and SWIFT)

### Asia
- INR, CNY, JPY, KRW
- Local payment gateways
- Cryptocurrency support

### Europe
- EUR, GBP, CHF
- SEPA transfers
- Card payments

### Americas
- USD, CAD, BRL, MXN
- ACH transfers
- Wire transfers
- Cryptocurrency

## Rate Limits

- **Standard API**: 100 requests per minute
- **Merchant API**: 500 requests per minute
- **Enterprise**: Custom limits

## Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Invalid API key |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error |

## SDKs Available

- JavaScript/TypeScript
- Python
- PHP
- Ruby
- Java
- Go

## Support

- Documentation: https://docs.betapay.com
- Support Email: support@betapay.com
- Developer Forum: https://community.betapay.com
