import React, { useState } from 'react';
import { Upload, Download, FileText, Image, Video, Music, File, Copy, Check, ExternalLink } from 'lucide-react';

export default function App() {
  const [files, setFiles] = useState([
    { name: 'whitepaper.pdf', type: 'pdf', size: '2.4 MB', uploadedAt: '2024-01-20', merkleRoot: '0x7a3f9...c2d1' },
    { name: 'demo-video.mp4', type: 'video', size: '15.2 MB', uploadedAt: '2024-01-19', merkleRoot: '0x9b2e8...f4a3' },
  ]);
  const [uploading, setUploading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    setTimeout(() => {
      const newFile = {
        name: file.name,
        type: file.type.split('/')[0] || 'file',
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
        uploadedAt: new Date().toISOString().split('T')[0],
        merkleRoot: '0x' + Math.random().toString(16).substr(2, 8) + '...' + Math.random().toString(16).substr(2, 4),
      };
      setFiles([newFile, ...files]);
      setUploading(false);
    }, 2000);
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(to bottom right, #0f172a, #581c87, #0f172a)', fontFamily: 'system-ui'}}>
      <div style={{background: 'rgba(0,0,0,0.3)', borderBottom: '1px solid rgba(168,85,247,0.2)', padding: '24px'}}>
        <h1 style={{fontSize: '30px', fontWeight: 'bold', color: 'white', margin: 0}}>Shelby Storage</h1>
        <p style={{color: '#d8b4fe', margin: '8px 0 0 0'}}>Decentralized File Storage on Aptos</p>
      </div>

      <div style={{maxWidth: '1200px', margin: '0 auto', padding: '32px 24px'}}>
        <div style={{background: 'rgba(255,255,255,0.1)', borderRadius: '16px', padding: '32px', marginBottom: '32px', border: '1px solid rgba(168,85,247,0.2)'}}>
          <h2 style={{fontSize: '24px', fontWeight: 'bold', color: 'white', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px'}}>
            <Upload style={{width: '24px', height: '24px', color: '#c084fc'}} />
            Upload to Shelby
          </h2>
          
          <label style={{display: 'block', cursor: 'pointer'}}>
            <div style={{border: '2px dashed rgba(168,85,247,0.5)', borderRadius: '12px', padding: '48px 24px', textAlign: 'center'}}>
              <input type="file" onChange={handleFileUpload} style={{position: 'absolute', opacity: 0}} disabled={uploading} />
              <Upload style={{width: '48px', height: '48px', color: '#c084fc', margin: '0 auto 16px'}} />
              <p style={{color: 'white', fontSize: '18px', marginBottom: '8px'}}>
                {uploading ? 'Uploading...' : 'Click to upload'}
              </p>
              <p style={{color: '#d8b4fe', fontSize: '14px'}}>Stored on Shelby network</p>
            </div>
          </label>

          {uploading && (
            <div style={{marginTop: '20px', background: 'rgba(168,85,247,0.1)', borderRadius: '12px', padding: '20px'}}>
              <div style={{color: 'white', marginBottom: '12px'}}>Processing upload...</div>
              <div style={{width: '100%', background: 'rgba(139,92,246,0.2)', borderRadius: '8px', height: '8px'}}>
                <div style={{background: 'linear-gradient(to right, #a855f7, #ec4899)', height: '100%', width: '70%', borderRadius: '8px'}}></div>
              </div>
            </div>
          )}
        </div>

        <div style={{background: 'rgba(255,255,255,0.1)', borderRadius: '16px', padding: '32px', border: '1px solid rgba(168,85,247,0.2)'}}>
          <h2 style={{fontSize: '24px', fontWeight: 'bold', color: 'white', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px'}}>
            <FileText style={{width: '24px', height: '24px', color: '#c084fc'}} />
            Your Files ({files.length})
          </h2>

          {files.map((file, index) => (
            <div key={index} style={{background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(168,85,247,0.2)', marginBottom: '16px'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '16px'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '12px', flex: 1}}>
                  <FileText style={{width: '20px', height: '20px', color: '#ef4444'}} />
                  <div>
                    <h3 style={{color: 'white', fontWeight: '500', marginBottom: '4px'}}>{file.name}</h3>
                    <div style={{display: 'flex', gap: '12px', color: '#d8b4fe', fontSize: '13px'}}>
                      <span>{file.size}</span>
                      <span>•</span>
                      <span>{file.uploadedAt}</span>
                    </div>
                  </div>
                </div>

                <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                  <button onClick={() => copyToClipboard(file.merkleRoot, index)} style={{padding: '10px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(168,85,247,0.2)', color: '#d8b4fe'}}>
                    {copiedIndex === index ? <><Check style={{width: '16px'}} /> Copied</> : <><Copy style={{width: '16px'}} /> Hash</>}
                  </button>
                  
                  <button style={{padding: '10px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(59,130,246,0.2)', color: '#93c5fd'}}>
                    <Download style={{width: '16px'}} /> Download
                  </button>
                  
                  <button style={{padding: '10px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(34,197,94,0.2)', color: '#86efac'}}>
                    <ExternalLink style={{width: '16px'}} /> Share
                  </button>
                </div>
              </div>

              <div style={{paddingTop: '16px', borderTop: '1px solid rgba(168,85,247,0.2)'}}>
                <div style={{color: '#c084fc', fontSize: '12px', marginBottom: '4px'}}>Merkle Root:</div>
                <div style={{color: '#d8b4fe', fontSize: '13px', fontFamily: 'monospace'}}>{file.merkleRoot}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{marginTop: '48px', textAlign: 'center', color: '#d8b4fe', fontSize: '14px'}}>
          <p>Built with Shelby Protocol • Powered by Aptos Blockchain</p>
        </div>
      </div>
    </div>
  );
}
