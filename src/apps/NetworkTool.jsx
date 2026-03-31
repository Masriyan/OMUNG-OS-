import React, { useState } from 'react';

export default function NetworkTool() {
  const [url, setUrl] = useState('https://httpbin.org/get');
  const [method, setMethod] = useState('GET');
  const [response, setResponse] = useState('');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendRequest = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setResponse('');
    setStatus(null);

    try {
      const res = await fetch(url, { method, mode: 'cors' });
      setStatus({ code: res.status, ok: res.ok, statusText: res.statusText });
      const contentType = res.headers.get('content-type') || '';
      let body;
      if (contentType.includes('json')) {
        body = JSON.stringify(await res.json(), null, 2);
      } else {
        body = await res.text();
      }
      setResponse(body.slice(0, 10000));
    } catch (err) {
      setStatus({ code: 0, ok: false, statusText: 'Error' });
      setResponse(`Request failed:\n${err.message}\n\nNote: Some URLs may be blocked by browser CORS policy.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="network-tool">
      <div className="network-url-bar">
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          style={{
            background: 'rgba(0,0,0,0.3)',
            border: '1px solid var(--glass-border)',
            borderRadius: '8px',
            padding: '10px',
            color: 'var(--accent-secondary)',
            fontWeight: 600,
            fontSize: '13px',
            outline: 'none',
          }}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
        <input
          className="network-url-input"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter URL..."
          onKeyDown={(e) => e.key === 'Enter' && sendRequest()}
        />
        <button
          className="network-send-btn"
          onClick={sendRequest}
          disabled={loading}
        >
          {loading ? '⏳' : '🚀 Send'}
        </button>
      </div>

      {status && (
        <div className={`network-status ${status.ok ? 'ok' : 'fail'}`}>
          Status: {status.code} {status.statusText}
        </div>
      )}

      <div className="network-response">
        {response || (loading ? 'Loading...' : 'Response will appear here...')}
      </div>
    </div>
  );
}
