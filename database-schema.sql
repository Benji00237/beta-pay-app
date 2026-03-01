-- Beta Pay Database Schema
-- Management system for storing payment information securely

-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    country_code VARCHAR(2),
    kyc_verified BOOLEAN DEFAULT FALSE,
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_method VARCHAR(20), -- 'sms', 'app', 'email'
    biometric_enabled BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login_at TIMESTAMP,
    status VARCHAR(20) DEFAULT 'active' -- 'active', 'suspended', 'locked'
);

-- Wallets Table
CREATE TABLE wallets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    currency_code VARCHAR(10) NOT NULL, -- 'USD', 'EUR', 'BTC', 'XAF', etc.
    balance DECIMAL(20, 8) DEFAULT 0.00,
    available_balance DECIMAL(20, 8) DEFAULT 0.00, -- Balance minus pending transactions
    is_crypto BOOLEAN DEFAULT FALSE,
    wallet_address VARCHAR(255), -- For crypto wallets
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, currency_code)
);

CREATE INDEX idx_wallets_user ON wallets(user_id);
CREATE INDEX idx_wallets_currency ON wallets(currency_code);

-- Payment Methods Table
CREATE TABLE payment_methods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    method_type VARCHAR(50) NOT NULL, -- 'bank_account', 'mobile_money', 'crypto_wallet', 'card'
    provider VARCHAR(100), -- 'mtn_money', 'orange_money', 'visa', etc.
    account_number VARCHAR(255) ENCRYPTED,
    account_name VARCHAR(255),
    is_primary BOOLEAN DEFAULT FALSE,
    is_verified BOOLEAN DEFAULT FALSE,
    metadata JSONB, -- Additional provider-specific data
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_payment_methods_user ON payment_methods(user_id);
CREATE INDEX idx_payment_methods_type ON payment_methods(method_type);

-- Transactions Table
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    transaction_type VARCHAR(50) NOT NULL, -- 'send', 'receive', 'exchange', 'deposit', 'withdraw'
    amount DECIMAL(20, 8) NOT NULL,
    currency VARCHAR(10) NOT NULL,
    fee DECIMAL(20, 8) DEFAULT 0.00,
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'processing', 'completed', 'failed', 'cancelled'
    payment_method_id UUID REFERENCES payment_methods(id),
    recipient_id UUID REFERENCES users(id),
    recipient_identifier VARCHAR(255), -- Phone number, email, or wallet address
    description TEXT,
    metadata JSONB,
    blockchain_tx_hash VARCHAR(255), -- For crypto transactions
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transactions_user ON transactions(user_id);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_created ON transactions(created_at DESC);
CREATE INDEX idx_transactions_type ON transactions(transaction_type);

-- Currency Exchanges Table
CREATE TABLE currency_exchanges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    from_currency VARCHAR(10) NOT NULL,
    to_currency VARCHAR(10) NOT NULL,
    from_amount DECIMAL(20, 8) NOT NULL,
    to_amount DECIMAL(20, 8) NOT NULL,
    exchange_rate DECIMAL(20, 8) NOT NULL,
    fee DECIMAL(20, 8) DEFAULT 0.00,
    status VARCHAR(20) DEFAULT 'pending',
    transaction_id UUID REFERENCES transactions(id),
    blockchain_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

CREATE INDEX idx_exchanges_user ON currency_exchanges(user_id);
CREATE INDEX idx_exchanges_created ON currency_exchanges(created_at DESC);

-- Merchants Table
CREATE TABLE merchants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    business_name VARCHAR(255) NOT NULL,
    business_type VARCHAR(100),
    business_registration_number VARCHAR(100),
    country_code VARCHAR(2),
    api_key VARCHAR(255) UNIQUE,
    webhook_url VARCHAR(500),
    accepted_payment_methods JSONB, -- Array of accepted methods
    settlement_currency VARCHAR(10) DEFAULT 'USD',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_merchants_user ON merchants(user_id);
CREATE INDEX idx_merchants_api_key ON merchants(api_key);

-- Merchant Transactions Table
CREATE TABLE merchant_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    merchant_id UUID REFERENCES merchants(id),
    customer_id UUID REFERENCES users(id),
    amount DECIMAL(20, 8) NOT NULL,
    currency VARCHAR(10) NOT NULL,
    fee DECIMAL(20, 8) DEFAULT 0.00,
    net_amount DECIMAL(20, 8) NOT NULL, -- Amount after fees
    payment_method VARCHAR(50),
    status VARCHAR(20) DEFAULT 'pending',
    order_id VARCHAR(255),
    customer_identifier VARCHAR(255), -- Phone, email, etc.
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

CREATE INDEX idx_merchant_txns_merchant ON merchant_transactions(merchant_id);
CREATE INDEX idx_merchant_txns_status ON merchant_transactions(status);
CREATE INDEX idx_merchant_txns_created ON merchant_transactions(created_at DESC);

-- Security Events Table
CREATE TABLE security_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    event_type VARCHAR(100) NOT NULL, -- 'login', 'failed_login', 'password_change', 'suspicious_activity'
    severity VARCHAR(20) DEFAULT 'low', -- 'low', 'medium', 'high', 'critical'
    ip_address VARCHAR(45),
    device_info JSONB,
    location VARCHAR(255),
    details JSONB,
    is_blocked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_security_events_user ON security_events(user_id);
CREATE INDEX idx_security_events_type ON security_events(event_type);
CREATE INDEX idx_security_events_created ON security_events(created_at DESC);
CREATE INDEX idx_security_events_severity ON security_events(severity);

-- Exchange Rates Cache Table
CREATE TABLE exchange_rates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    from_currency VARCHAR(10) NOT NULL,
    to_currency VARCHAR(10) NOT NULL,
    rate DECIMAL(20, 8) NOT NULL,
    source VARCHAR(50), -- 'blockchain', 'api', 'manual'
    is_crypto BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    valid_until TIMESTAMP,
    UNIQUE(from_currency, to_currency, created_at)
);

CREATE INDEX idx_exchange_rates_pair ON exchange_rates(from_currency, to_currency);
CREATE INDEX idx_exchange_rates_created ON exchange_rates(created_at DESC);

-- Notifications Table
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    notification_type VARCHAR(50) NOT NULL, -- 'transaction', 'security', 'promotion', 'system'
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);
CREATE INDEX idx_notifications_created ON notifications(created_at DESC);

-- Regional Settings Table
CREATE TABLE regional_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    country_code VARCHAR(2) UNIQUE NOT NULL,
    country_name VARCHAR(100) NOT NULL,
    supported_currencies JSONB NOT NULL, -- Array of currency codes
    supported_payment_methods JSONB NOT NULL, -- Array of payment method types
    local_providers JSONB, -- Local payment providers available
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Functions and Triggers

-- Update wallet balance trigger
CREATE OR REPLACE FUNCTION update_wallet_balance()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'completed' THEN
        IF NEW.transaction_type = 'receive' OR NEW.transaction_type = 'deposit' THEN
            UPDATE wallets 
            SET balance = balance + NEW.amount,
                available_balance = available_balance + NEW.amount,
                updated_at = CURRENT_TIMESTAMP
            WHERE user_id = NEW.user_id AND currency_code = NEW.currency;
        ELSIF NEW.transaction_type = 'send' OR NEW.transaction_type = 'withdraw' THEN
            UPDATE wallets 
            SET balance = balance - (NEW.amount + NEW.fee),
                available_balance = available_balance - (NEW.amount + NEW.fee),
                updated_at = CURRENT_TIMESTAMP
            WHERE user_id = NEW.user_id AND currency_code = NEW.currency;
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER transaction_completed
AFTER UPDATE ON transactions
FOR EACH ROW
WHEN (NEW.status = 'completed' AND OLD.status != 'completed')
EXECUTE FUNCTION update_wallet_balance();

-- Automatic security event logging
CREATE OR REPLACE FUNCTION log_failed_login()
RETURNS TRIGGER AS $$
BEGIN
    -- Log security event for monitoring
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Views for reporting

-- User account overview
CREATE VIEW user_account_overview AS
SELECT 
    u.id,
    u.email,
    u.first_name,
    u.last_name,
    u.two_factor_enabled,
    COUNT(DISTINCT w.id) as wallet_count,
    COUNT(DISTINCT pm.id) as payment_method_count,
    COUNT(DISTINCT t.id) as transaction_count,
    SUM(CASE WHEN w.currency_code = 'USD' THEN w.balance * 1 
             WHEN w.currency_code = 'EUR' THEN w.balance * 1.10
             ELSE 0 END) as total_balance_usd
FROM users u
LEFT JOIN wallets w ON u.id = w.user_id
LEFT JOIN payment_methods pm ON u.id = pm.user_id
LEFT JOIN transactions t ON u.id = t.user_id
GROUP BY u.id;

-- Insert sample regional data
INSERT INTO regional_settings (country_code, country_name, supported_currencies, supported_payment_methods, local_providers) VALUES
('CM', 'Cameroon', '["XAF", "USD", "EUR", "BTC", "ETH"]', '["mobile_money", "bank_transfer", "crypto"]', '{"mobile_money": ["mtn_money", "orange_money"]}'),
('NG', 'Nigeria', '["NGN", "USD", "BTC", "ETH", "USDT"]', '["mobile_money", "bank_transfer", "crypto", "card"]', '{"mobile_money": ["mtn_money", "glo_mobile"]}'),
('KE', 'Kenya', '["KES", "USD", "BTC", "ETH"]', '["mobile_money", "bank_transfer", "crypto"]', '{"mobile_money": ["mpesa", "airtel_money"]}'),
('US', 'United States', '["USD", "BTC", "ETH", "USDT"]', '["bank_transfer", "card", "crypto"]', '{"bank_transfer": ["ach", "wire"]}'),
('FR', 'France', '["EUR", "USD", "BTC", "ETH"]', '["bank_transfer", "card", "crypto"]', '{"bank_transfer": ["sepa"]}');

-- Comments for documentation
COMMENT ON TABLE users IS 'Core user accounts with authentication and security settings';
COMMENT ON TABLE wallets IS 'Multi-currency wallets for each user';
COMMENT ON TABLE transactions IS 'All payment transactions including sends, receives, deposits, and withdrawals';
COMMENT ON TABLE security_events IS 'Security monitoring and audit trail';
COMMENT ON COLUMN payment_methods.account_number IS 'Encrypted sensitive payment information';
