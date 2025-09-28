import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface MermaidProps {
  chart: string;
  className?: string;
}

export const Mermaid = ({ chart, className = '' }: MermaidProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'base',
      themeVariables: {
        background: '#1a1f2e',
        primaryColor: '#3b82f6',
        primaryTextColor: '#ffffff',
        primaryBorderColor: '#374151',
        lineColor: '#6b7280',
        secondaryColor: '#374151',
        tertiaryColor: '#1f2937',
        fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        fontSize: '16px',
        darkMode: true,
      },
      flowchart: {
        useMaxWidth: true,
        htmlLabels: true,
        nodeSpacing: 50,
        rankSpacing: 50,
      },
      securityLevel: 'loose',
      fontFamily: 'ui-sans-serif, system-ui, sans-serif',
    });
  }, []);

  useEffect(() => {
    if (ref.current && chart) {
      const renderChart = async () => {
        try {
          const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
          ref.current!.innerHTML = '';
          const { svg } = await mermaid.render(id, chart);
          ref.current!.innerHTML = svg;
        } catch (error) {
          console.error('Mermaid rendering error:', error);
          ref.current!.innerHTML = '<p class="text-destructive">Error rendering diagram</p>';
        }
      };
      renderChart();
    }
  }, [chart]);

  return <div ref={ref} className={`mermaid-container ${className}`} style={{fontSize: '14px', lineHeight: '1.4'}} />;
};