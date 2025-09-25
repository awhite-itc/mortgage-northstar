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
        background: 'hsl(var(--background))',
        primaryColor: 'hsl(var(--primary))',
        primaryTextColor: 'hsl(var(--primary-foreground))',
        primaryBorderColor: 'hsl(var(--border))',
        lineColor: 'hsl(var(--border))',
        secondaryColor: 'hsl(var(--secondary))',
        tertiaryColor: 'hsl(var(--muted))',
        fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        fontSize: '12px',
        darkMode: false,
      },
      flowchart: {
        useMaxWidth: true,
        htmlLabels: true,
      },
      securityLevel: 'loose',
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

  return <div ref={ref} className={`mermaid-container ${className}`} />;
};