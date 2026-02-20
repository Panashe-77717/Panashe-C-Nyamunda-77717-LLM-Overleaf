'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Download } from 'lucide-react';

interface MermaidDiagramProps {
  code: string;
  title: string;
}

export default function MermaidDiagram({ code, title }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRendering, setIsRendering] = useState(true);

  useEffect(() => {
    const renderDiagram = async () => {
      if (!containerRef.current || !code) return;

      setIsRendering(true);
      setError(null);

      try {
        const mermaid = (await import('mermaid')).default;

        mermaid.initialize({
          startOnLoad: false,
          theme: 'default',
          securityLevel: 'loose',
          fontFamily: 'sans-serif',
        });

        const id = `mermaid-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        let cleanCode = code.trim();
        cleanCode = cleanCode.replace(/^```(?:mermaid)?\n?/, '').replace(/```$/, '').trim();

        const { svg } = await mermaid.render(id, cleanCode);

        if (containerRef.current) {
          containerRef.current.innerHTML = svg;
        }
      } catch (err) {
        console.error('Mermaid rendering error:', err);
        setError(err instanceof Error ? err.message : 'Failed to render diagram');
      } finally {
        setIsRendering(false);
      }
    };

    renderDiagram();
  }, [code]);

  const handleDownload = () => {
    if (!containerRef.current) return;

    const svgElement = containerRef.current.querySelector('svg');
    if (!svgElement) return;

    const svgData = new XMLSerializer().serializeToString(svgElement);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 flex justify-between items-center">
        <h4 className="font-medium text-gray-900">{title}</h4>
        {!isRendering && !error && (
          <button
            onClick={handleDownload}
            className="text-gray-500 hover:text-gray-700 p-1.5 hover:bg-gray-200 rounded-md transition-colors"
            title="Download SVG"
          >
            <Download className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="p-4">
        {isRendering && !error && (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-red-700 font-medium">Failed to render diagram</p>
              <p className="text-xs text-red-600 mt-1">{error}</p>
              <details className="mt-2">
                <summary className="text-xs text-red-500 cursor-pointer">View raw code</summary>
                <pre className="mt-2 p-2 bg-red-100 rounded text-xs overflow-x-auto">
                  {code}
                </pre>
              </details>
            </div>
          </div>
        )}

        <div
          ref={containerRef}
          className="mermaid overflow-x-auto"
          style={{ display: error ? 'none' : 'block' }}
        />
      </div>
    </div>
  );
}
