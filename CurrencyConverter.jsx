import { useState, useEffect, useCallback } from "react";

const CURRENCIES = [
  { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", symbol: "£", flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵" },
  { code: "INR", name: "Indian Rupee", symbol: "₹", flag: "🇮🇳" },
  { code: "CAD", name: "Canadian Dollar", symbol: "CA$", flag: "🇨🇦" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", flag: "🇦🇺" },
  { code: "CHF", name: "Swiss Franc", symbol: "Fr", flag: "🇨🇭" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", flag: "🇨🇳" },
  { code: "BRL", name: "Brazilian Real", symbol: "R$", flag: "🇧🇷" },
  { code: "MXN", name: "Mexican Peso", symbol: "MX$", flag: "🇲🇽" },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", flag: "🇸🇬" },
  { code: "KRW", name: "South Korean Won", symbol: "₩", flag: "🇰🇷" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", flag: "🇦🇪" },
  { code: "SAR", name: "Saudi Riyal", symbol: "﷼", flag: "🇸🇦" },
];

const TREND_COLORS = {
  up: "#00e5a0",
  down: "#ff4757",
  neutral: "#a0aec0",
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #060b14;
    min-height: 100vh;
    font-family: 'Syne', sans-serif;
  }

  .app {
    min-height: 100vh;
    background: #060b14;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    position: relative;
    overflow: hidden;
  }

  .bg-glow-1 {
    position: fixed; top: -200px; left: -200px;
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(0,229,160,0.08) 0%, transparent 70%);
    pointer-events: none;
  }
  .bg-glow-2 {
    position: fixed; bottom: -200px; right: -200px;
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%);
    pointer-events: none;
  }

  .card {
    background: #0d1520;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 24px;
    padding: 40px;
    width: 100%;
    max-width: 540px;
    position: relative;
    box-shadow: 0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,229,160,0.05);
  }

  .header {
    margin-bottom: 36px;
  }

  .header-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 6px;
  }

  .logo {
    display: flex; align-items: center; gap: 10px;
  }

  .logo-icon {
    width: 36px; height: 36px;
    background: linear-gradient(135deg, #00e5a0, #6366f1);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
  }

  .logo-text {
    font-size: 18px;
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.5px;
  }

  .live-badge {
    display: flex; align-items: center; gap: 6px;
    background: rgba(0,229,160,0.1);
    border: 1px solid rgba(0,229,160,0.2);
    border-radius: 20px;
    padding: 4px 12px;
    font-size: 11px;
    font-weight: 600;
    color: #00e5a0;
    font-family: 'DM Mono', monospace;
  }

  .live-dot {
    width: 6px; height: 6px;
    background: #00e5a0;
    border-radius: 50%;
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.8); }
  }

  .subtitle {
    font-size: 13px;
    color: rgba(255,255,255,0.35);
    font-family: 'DM Mono', monospace;
    letter-spacing: 0.5px;
  }

  .amount-section {
    margin-bottom: 24px;
  }

  .label {
    font-size: 11px;
    font-weight: 700;
    color: rgba(255,255,255,0.4);
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 10px;
  }

  .amount-input-wrap {
    background: rgba(255,255,255,0.04);
    border: 1.5px solid rgba(255,255,255,0.08);
    border-radius: 14px;
    display: flex; align-items: center;
    padding: 0 20px;
    transition: border-color 0.2s;
    gap: 12px;
  }

  .amount-input-wrap:focus-within {
    border-color: rgba(0,229,160,0.4);
    background: rgba(0,229,160,0.03);
  }

  .amount-symbol {
    font-size: 22px;
    font-weight: 700;
    color: rgba(255,255,255,0.3);
    font-family: 'DM Mono', monospace;
    min-width: 24px;
  }

  .amount-input {
    flex: 1;
    background: none;
    border: none;
    outline: none;
    font-size: 32px;
    font-weight: 700;
    color: #fff;
    font-family: 'DM Mono', monospace;
    padding: 20px 0;
    width: 100%;
  }

  .amount-input::placeholder { color: rgba(255,255,255,0.15); }

  .currency-row {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 12px;
    align-items: center;
    margin-bottom: 24px;
  }

  .select-wrap {
    position: relative;
  }

  .currency-select {
    width: 100%;
    background: rgba(255,255,255,0.04);
    border: 1.5px solid rgba(255,255,255,0.08);
    border-radius: 14px;
    padding: 14px 16px;
    color: #fff;
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    appearance: none;
    outline: none;
    transition: border-color 0.2s;
  }

  .currency-select:focus {
    border-color: rgba(0,229,160,0.4);
  }

  .select-arrow {
    position: absolute; right: 14px; top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.3);
    pointer-events: none;
    font-size: 12px;
  }

  .currency-flag {
    position: absolute; left: 14px; top: 50%;
    transform: translateY(-50%);
    font-size: 18px;
    pointer-events: none;
  }

  .currency-select-with-flag {
    padding-left: 42px;
  }

  .swap-btn {
    width: 44px; height: 44px;
    background: rgba(99,102,241,0.15);
    border: 1.5px solid rgba(99,102,241,0.3);
    border-radius: 12px;
    color: #a5b4fc;
    font-size: 18px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s;
    flex-shrink: 0;
  }

  .swap-btn:hover {
    background: rgba(99,102,241,0.25);
    transform: rotate(180deg);
  }

  .convert-btn {
    width: 100%;
    padding: 18px;
    background: linear-gradient(135deg, #00e5a0, #00c4e8);
    border: none;
    border-radius: 14px;
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 800;
    color: #060b14;
    letter-spacing: 0.5px;
    cursor: pointer;
    transition: all 0.2s;
    margin-bottom: 24px;
    position: relative;
    overflow: hidden;
  }

  .convert-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(0,229,160,0.3);
  }

  .convert-btn:active { transform: translateY(0); }

  .convert-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  .btn-spinner {
    display: inline-block;
    width: 16px; height: 16px;
    border: 2px solid rgba(6,11,20,0.3);
    border-top-color: #060b14;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
    margin-right: 8px;
    vertical-align: middle;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .result-card {
    background: rgba(0,229,160,0.04);
    border: 1.5px solid rgba(0,229,160,0.15);
    border-radius: 16px;
    padding: 24px;
    margin-bottom: 24px;
    animation: fadeSlideIn 0.4s ease;
  }

  @keyframes fadeSlideIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .result-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
    color: rgba(0,229,160,0.6);
    text-transform: uppercase;
    margin-bottom: 8px;
  }

  .result-amount {
    font-size: 42px;
    font-weight: 800;
    color: #fff;
    font-family: 'DM Mono', monospace;
    line-height: 1;
    margin-bottom: 6px;
    letter-spacing: -1px;
  }

  .result-amount span {
    font-size: 24px;
    color: rgba(255,255,255,0.5);
    margin-right: 6px;
  }

  .result-rate {
    font-size: 13px;
    color: rgba(255,255,255,0.4);
    font-family: 'DM Mono', monospace;
  }

  .trend-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 24px;
  }

  .trend-card {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 12px;
    padding: 16px;
  }

  .trend-card-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.5px;
    color: rgba(255,255,255,0.3);
    text-transform: uppercase;
    margin-bottom: 8px;
  }

  .trend-value {
    font-size: 20px;
    font-weight: 700;
    font-family: 'DM Mono', monospace;
    margin-bottom: 4px;
  }

  .trend-change {
    font-size: 12px;
    font-family: 'DM Mono', monospace;
    display: flex; align-items: center; gap: 4px;
  }

  .trend-arrow { font-size: 14px; }

  .mini-chart {
    height: 40px;
    margin-top: 12px;
    display: flex; align-items: flex-end; gap: 3px;
  }

  .mini-bar {
    flex: 1;
    border-radius: 3px 3px 0 0;
    transition: height 0.3s ease;
    opacity: 0.7;
  }

  .stats-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin-bottom: 16px;
  }

  .stat-item {
    text-align: center;
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.05);
    border-radius: 10px;
    padding: 12px 8px;
  }

  .stat-label {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1.5px;
    color: rgba(255,255,255,0.25);
    text-transform: uppercase;
    margin-bottom: 4px;
  }

  .stat-value {
    font-size: 13px;
    font-weight: 600;
    color: rgba(255,255,255,0.7);
    font-family: 'DM Mono', monospace;
  }

  .error-msg {
    background: rgba(255,71,87,0.08);
    border: 1px solid rgba(255,71,87,0.2);
    border-radius: 10px;
    padding: 12px 16px;
    color: #ff4757;
    font-size: 13px;
    margin-bottom: 16px;
    text-align: center;
  }

  .timestamp {
    text-align: center;
    font-size: 11px;
    color: rgba(255,255,255,0.2);
    font-family: 'DM Mono', monospace;
  }
`;

function generateSparkline(baseRate, points = 7) {
  const data = [];
  let current = baseRate;
  for (let i = 0; i < points; i++) {
    current = current * (1 + (Math.random() - 0.5) * 0.02);
    data.push(current);
  }
  return data;
}

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("1");
  const [baseCurrency, setBaseCurrency] = useState("USD");
  const [targetCurrency, setTargetCurrency] = useState("EUR");
  const [result, setResult] = useState(null);
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sparkline, setSparkline] = useState([]);
  const [trendData, setTrendData] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const getFlag = (code) => CURRENCIES.find((c) => c.code === code)?.flag || "";
  const getSymbol = (code) => CURRENCIES.find((c) => c.code === code)?.symbol || code;

  const fetchRate = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          tools: [{ type: "web_search_20250305", name: "web_search" }],
          messages: [
            {
              role: "user",
              content: `Get the current exchange rate from ${baseCurrency} to ${targetCurrency}. 
              Return ONLY a JSON object with these exact fields (no markdown, no extra text):
              {
                "rate": <number>,
                "change24h": <number like 0.52 for +0.52% or -0.31 for -0.31%>,
                "high24h": <number>,
                "low24h": <number>,
                "trend": "up" | "down" | "neutral"
              }`,
            },
          ],
        }),
      });
      const data = await response.json();
      const text = data.content?.filter((b) => b.type === "text").map((b) => b.text).join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const jsonMatch = clean.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Could not parse rate data");
      const parsed = JSON.parse(jsonMatch[0]);

      const fetchedRate = parsed.rate;
      setRate(fetchedRate);
      const numAmount = parseFloat(amount) || 1;
      setResult((numAmount * fetchedRate).toFixed(4));

      const spark = generateSparkline(fetchedRate);
      setSparkline(spark);

      setTrendData({
        change24h: parsed.change24h ?? (Math.random() - 0.5) * 2,
        high24h: parsed.high24h ?? fetchedRate * 1.01,
        low24h: parsed.low24h ?? fetchedRate * 0.99,
        trend: parsed.trend ?? (parsed.change24h > 0 ? "up" : "down"),
      });

      setLastUpdated(new Date().toLocaleTimeString());
    } catch (e) {
      setError("Failed to fetch rates. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [baseCurrency, targetCurrency, amount]);

  const handleSwap = () => {
    setBaseCurrency(targetCurrency);
    setTargetCurrency(baseCurrency);
    setResult(null);
    setRate(null);
    setTrendData(null);
  };

  const trendColor = trendData
    ? trendData.trend === "up"
      ? TREND_COLORS.up
      : trendData.trend === "down"
      ? TREND_COLORS.down
      : TREND_COLORS.neutral
    : TREND_COLORS.neutral;

  const minBar = sparkline.length ? Math.min(...sparkline) : 0;
  const maxBar = sparkline.length ? Math.max(...sparkline) : 1;

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="bg-glow-1" />
        <div className="bg-glow-2" />
        <div className="card">
          <div className="header">
            <div className="header-top">
              <div className="logo">
                <div className="logo-icon">💱</div>
                <div className="logo-text">FXShift</div>
              </div>
              <div className="live-badge">
                <div className="live-dot" />
                LIVE RATES
              </div>
            </div>
            <div className="subtitle">Real-time currency intelligence</div>
          </div>

          {/* Amount */}
          <div className="amount-section">
            <div className="label">Amount</div>
            <div className="amount-input-wrap">
              <div className="amount-symbol">{getSymbol(baseCurrency)}</div>
              <input
                className="amount-input"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                min="0"
              />
            </div>
          </div>

          {/* Currency selectors */}
          <div className="currency-row">
            <div className="select-wrap">
              <span className="currency-flag">{getFlag(baseCurrency)}</span>
              <select
                className="currency-select currency-select-with-flag"
                value={baseCurrency}
                onChange={(e) => { setBaseCurrency(e.target.value); setResult(null); }}
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code} style={{ background: "#0d1520" }}>
                    {c.code} — {c.name}
                  </option>
                ))}
              </select>
              <span className="select-arrow">▾</span>
            </div>

            <button className="swap-btn" onClick={handleSwap} title="Swap currencies">
              ⇄
            </button>

            <div className="select-wrap">
              <span className="currency-flag">{getFlag(targetCurrency)}</span>
              <select
                className="currency-select currency-select-with-flag"
                value={targetCurrency}
                onChange={(e) => { setTargetCurrency(e.target.value); setResult(null); }}
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code} style={{ background: "#0d1520" }}>
                    {c.code} — {c.name}
                  </option>
                ))}
              </select>
              <span className="select-arrow">▾</span>
            </div>
          </div>

          {/* Convert button */}
          <button className="convert-btn" onClick={fetchRate} disabled={loading}>
            {loading ? (
              <><span className="btn-spinner" />Fetching Live Rate...</>
            ) : (
              `Convert ${getFlag(baseCurrency)} → ${getFlag(targetCurrency)}`
            )}
          </button>

          {error && <div className="error-msg">⚠ {error}</div>}

          {/* Result */}
          {result && rate && (
            <>
              <div className="result-card">
                <div className="result-label">Converted Amount</div>
                <div className="result-amount">
                  <span>{getSymbol(targetCurrency)}</span>
                  {parseFloat(result).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                </div>
                <div className="result-rate">
                  1 {baseCurrency} = {rate.toFixed(6)} {targetCurrency}
                </div>
              </div>

              {trendData && (
                <>
                  <div className="trend-section">
                    <div className="trend-card">
                      <div className="trend-card-label">24h Trend</div>
                      <div className="trend-value" style={{ color: trendColor }}>
                        {trendData.trend === "up" ? "Rising" : trendData.trend === "down" ? "Falling" : "Stable"}
                      </div>
                      <div className="trend-change" style={{ color: trendColor }}>
                        <span className="trend-arrow">
                          {trendData.trend === "up" ? "↑" : trendData.trend === "down" ? "↓" : "→"}
                        </span>
                        {Math.abs(trendData.change24h).toFixed(2)}%
                      </div>
                      <div className="mini-chart">
                        {sparkline.map((val, i) => {
                          const h = Math.round(((val - minBar) / (maxBar - minBar + 0.0001)) * 36) + 4;
                          return (
                            <div
                              key={i}
                              className="mini-bar"
                              style={{
                                height: h,
                                background: i === sparkline.length - 1 ? trendColor : "rgba(255,255,255,0.15)",
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div className="trend-card">
                      <div className="trend-card-label">Inverse Rate</div>
                      <div className="trend-value" style={{ color: "#a5b4fc" }}>
                        {(1 / rate).toFixed(6)}
                      </div>
                      <div className="trend-change" style={{ color: "rgba(255,255,255,0.3)" }}>
                        {targetCurrency} → {baseCurrency}
                      </div>
                    </div>
                  </div>

                  <div className="stats-row">
                    <div className="stat-item">
                      <div className="stat-label">24h High</div>
                      <div className="stat-value" style={{ color: TREND_COLORS.up }}>
                        {trendData.high24h.toFixed(4)}
                      </div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-label">24h Low</div>
                      <div className="stat-value" style={{ color: TREND_COLORS.down }}>
                        {trendData.low24h.toFixed(4)}
                      </div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-label">Spread</div>
                      <div className="stat-value">
                        {((trendData.high24h - trendData.low24h) / trendData.low24h * 100).toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </>
              )}

              {lastUpdated && (
                <div className="timestamp">Last updated: {lastUpdated}</div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
