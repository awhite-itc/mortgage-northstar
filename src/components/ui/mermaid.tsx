import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface MermaidProps {
  chart: string;
  className?: string;
}

export const Mermaid = ({ chart, className = '' }: MermaidProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Detect dark mode
    const isDarkMode = document.documentElement.classList.contains('dark');
    
    mermaid.initialize({
      startOnLoad: true,
      theme: 'base',
      themeVariables: {
        // Use high contrast colors for both modes
        background: isDarkMode ? '#1f2937' : '#ffffff',
        primaryColor: isDarkMode ? '#3b82f6' : '#60a5fa',
        primaryTextColor: isDarkMode ? '#f9fafb' : '#111827',
        primaryBorderColor: isDarkMode ? '#60a5fa' : '#3b82f6',
        lineColor: isDarkMode ? '#9ca3af' : '#6b7280',
        secondaryColor: isDarkMode ? '#374151' : '#e5e7eb',
        tertiaryColor: isDarkMode ? '#1f2937' : '#ffffff',
        // Ensure text is always visible
        textColor: isDarkMode ? '#f9fafb' : '#111827',
        mainBkg: isDarkMode ? '#374151' : '#f3f4f6',
        secondBkg: isDarkMode ? '#4b5563' : '#e5e7eb',
        // Actor/participant boxes in sequence diagrams
        actorBkg: isDarkMode ? '#374151' : '#f3f4f6',
        actorBorder: isDarkMode ? '#60a5fa' : '#3b82f6',
        actorTextColor: isDarkMode ? '#f9fafb' : '#111827',
        actorLineColor: isDarkMode ? '#9ca3af' : '#6b7280',
        // Sequence diagram specific
        signalColor: isDarkMode ? '#f9fafb' : '#111827',
        signalTextColor: isDarkMode ? '#f9fafb' : '#111827',
        labelBoxBkgColor: isDarkMode ? '#374151' : '#f3f4f6',
        labelBoxBorderColor: isDarkMode ? '#60a5fa' : '#3b82f6',
        labelTextColor: isDarkMode ? '#f9fafb' : '#111827',
        // Flowchart specific
        nodeBorder: isDarkMode ? '#60a5fa' : '#3b82f6',
        clusterBkg: isDarkMode ? '#1f2937' : '#f9fafb',
        clusterBorder: isDarkMode ? '#60a5fa' : '#3b82f6',
        defaultLinkColor: isDarkMode ? '#9ca3af' : '#6b7280',
        // Font settings
        fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        fontSize: '22px',
        darkMode: isDarkMode,
      },
      flowchart: {
        useMaxWidth: true,
        htmlLabels: true,
        nodeSpacing: 60,
        rankSpacing: 60,
        padding: 20,
      },
      sequence: {
        useMaxWidth: true,
        actorMargin: 80,
        boxMargin: 10,
        boxTextMargin: 5,
        noteMargin: 10,
        messageMargin: 40,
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

  return <div ref={ref} className={`mermaid-container ${className}`} />;
};