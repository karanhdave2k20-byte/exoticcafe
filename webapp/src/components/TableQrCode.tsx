'use client';

import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';

interface TableQrCodeProps {
  tableId: string | number;
  serverIp?: string;
  size?: number;
  className?: string;
}

export default function TableQrCode({ tableId, serverIp, size = 220, className = '' }: TableQrCodeProps) {
  const [svgContent, setSvgContent] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hostname = serverIp && serverIp !== 'localhost' ? serverIp : window.location.hostname || 'localhost';
    const port = window.location.port ? `:${window.location.port}` : '';
    const tableUrl = `${window.location.protocol}//${hostname}${port}/table/${tableId}`;

    QRCode.toString(tableUrl, {
      type: 'svg',
      margin: 1,
      color: {
        dark: '#1e1b4b',
        light: '#ffffff',
      },
      errorCorrectionLevel: 'H',
    })
      .then(svg => setSvgContent(svg))
      .catch(() => {
        QRCode.toDataURL(tableUrl, { margin: 1 })
          .then(url => setSvgContent(`<img src="${url}" alt="Table QR" class="w-full h-full object-contain" />`));
      });
  }, [tableId, serverIp]);

  if (!svgContent) {
    return (
      <div 
        style={{ width: size, height: size }} 
        className={`flex items-center justify-center bg-slate-50 border border-purple-100 rounded-xl animate-pulse ${className}`}
      >
        <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:rounded-xl select-none ${className}`}
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
}
