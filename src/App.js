import React, { useState } from 'react';

function App() {
  const [url, setUrl] = useState('');
  const [links, setLinks] = useState([]);

  const shortenUrl = () => {
    if (!url) return;
    
    const shortCode = Math.random().toString(36).substr(2, 6);
    const newLink = {
      id: Date.now(),
      original: url,
      short: `${window.location.origin}/${shortCode}`
    };
    
    setLinks([newLink, ...links]);
    setUrl('');
  };

  const copyLink = (shortUrl) => {
    navigator.clipboard.writeText(shortUrl);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h1>🔗 Link Shortener</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter URL to shorten..."
          style={{ 
            width: '70%', 
            padding: '10px', 
            marginRight: '10px',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        />
        <button 
          onClick={shortenUrl}
          style={{
            padding: '10px 20px',
            background: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Shorten
        </button>
      </div>

      {links.length > 0 && (
        <div>
          <h3>Shortened Links:</h3>
          {links.map(link => (
            <div key={link.id} style={{ 
              padding: '10px', 
              border: '1px solid #eee', 
              marginBottom: '10px',
              borderRadius: '4px'
            }}>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>
                {link.original}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <a href={link.original} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff' }}>
                  {link.short}
                </a>
                <button 
                  onClick={() => copyLink(link.short)}
                  style={{
                    padding: '5px 10px',
                    background: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '3px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  Copy
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;