/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { Palette, Eraser, Trash2, Download, Smile, Sparkles, Star } from 'lucide-react';
import { playSparkleSound, playBounceSound } from '../lib/audioEffects';

interface DrawingCanvasProps {
  onUnlockAchievement: (id: string) => void;
}

const PASTEL_COLORS = [
  { name: 'Sky Blue', hex: '#60a5fa', tailwind: 'bg-blue-400' },
  { name: 'Bubblegum Pink', hex: '#f472b6', tailwind: 'bg-pink-400' },
  { name: 'Frog Green', hex: '#34d399', tailwind: 'bg-emerald-400' },
  { name: 'Sun Yellow', hex: '#fbbf24', tailwind: 'bg-amber-400' },
  { name: 'Royal Purple', hex: '#a78bfa', tailwind: 'bg-violet-400' },
  { name: 'Carrot Orange', hex: '#fb923c', tailwind: 'bg-orange-400' },
  { name: 'Ruby Red', hex: '#f87171', tailwind: 'bg-red-400' },
  { name: 'Midnight', hex: '#1e293b', tailwind: 'bg-slate-800' },
];

const STAMPS = ['⭐', '❤️', '🥕', '🐳', '🤖', '🐶', '🦄', '🌈', '🌻', '🎈'];

export default function DrawingCanvas({ onUnlockAchievement }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  const [color, setColor] = useState('#1e293b'); // Default midnight
  const [lineWidth, setLineWidth] = useState(8);
  const [isDrawing, setIsDrawing] = useState(false);
  const [activeTool, setActiveTool] = useState<'brush' | 'eraser' | 'stamp'>('brush');
  const [selectedStamp, setSelectedStamp] = useState('⭐');

  // Set up responsive canvas dimensions
  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current || !containerRef.current) return;
      const canvas = canvasRef.current;
      const rect = containerRef.current.getBoundingClientRect();
      
      // Save canvas contents before resizing
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tempCtx = tempCanvas.getContext('2d');
      if (tempCtx) {
        tempCtx.drawImage(canvas, 0, 0);
      }
      
      // Resize
      canvas.width = rect.width;
      canvas.height = Math.max(380, rect.height - 150);
      
      // Draw contents back
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.drawImage(tempCanvas, 0, 0);
      }
    };

    handleResize();
    const observer = new ResizeObserver((entries) => {
      window.requestAnimationFrame(() => {
        if (!Array.isArray(entries) || !entries.length) return;
        handleResize();
      });
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent): { x: number; y: number } | null => {
    if (!canvasRef.current) return null;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    
    let clientX, clientY;
    if ('touches' in e) {
      if (e.touches.length === 0) return null;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const coords = getCoordinates(e);
    if (!coords || !canvasRef.current) return;

    if (activeTool === 'stamp') {
      placeStamp(coords.x, coords.y);
      return;
    }

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
    ctx.strokeStyle = activeTool === 'eraser' ? '#ffffff' : color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    setIsDrawing(true);
    onUnlockAchievement('draw_picture');
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || activeTool === 'stamp' || !canvasRef.current) return;
    e.preventDefault();
    
    const coords = getCoordinates(e);
    if (!coords) return;
    
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const placeStamp = (x: number, y: number) => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    
    ctx.font = `${lineWidth * 5}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(selectedStamp, x, y);
    
    playSparkleSound();
    onUnlockAchievement('draw_picture');
  };

  const clearCanvas = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    playBounceSound();
  };

  const downloadDrawing = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = 'my-storybook-art.png';
    link.href = canvasRef.current.toDataURL();
    link.click();
    playSparkleSound();
  };

  return (
    <div id="drawing-canvas-section" ref={containerRef} className="flex flex-col h-full bg-orange-50/50 p-4 md:p-6 rounded-3xl border-4 border-amber-200">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-2xl font-bold text-amber-900 flex items-center gap-2">
            <Palette className="w-7 h-7 text-amber-600" />
            Storybook Drawing Board
          </h2>
          <p className="text-amber-700/80 text-sm">Draw your favorite characters and stamp cute stickers!</p>
        </div>
        
        <div className="flex gap-2">
          <button
            id="clear-canvas-btn"
            onClick={clearCanvas}
            className="flex items-center gap-2 bg-rose-100 hover:bg-rose-200 text-rose-700 font-semibold px-4 py-2 rounded-full transition text-sm active:scale-95 shadow-sm"
          >
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
          <button
            id="download-canvas-btn"
            onClick={downloadDrawing}
            className="flex items-center gap-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 font-semibold px-4 py-2 rounded-full transition text-sm active:scale-95 shadow-sm"
          >
            <Download className="w-4 h-4" /> Save Drawing
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        {/* Controls Column */}
        <div className="lg:col-span-3 flex flex-col gap-4 bg-white/80 p-4 rounded-2xl border-2 border-amber-100 shadow-sm">
          {/* Tool Selection */}
          <div>
            <h3 className="font-bold text-amber-900 text-sm mb-2 flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-amber-600" /> Magic Tools
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                id="tool-brush"
                onClick={() => setActiveTool('brush')}
                className={`py-2 px-3 rounded-xl flex flex-col items-center gap-1 border font-semibold text-xs transition ${
                  activeTool === 'brush'
                    ? 'bg-amber-100 border-amber-400 text-amber-900 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <Palette className="w-5 h-5" />
                Brush
              </button>
              <button
                id="tool-eraser"
                onClick={() => setActiveTool('eraser')}
                className={`py-2 px-3 rounded-xl flex flex-col items-center gap-1 border font-semibold text-xs transition ${
                  activeTool === 'eraser'
                    ? 'bg-amber-100 border-amber-400 text-amber-900 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <Eraser className="w-5 h-5" />
                Eraser
              </button>
              <button
                id="tool-stamp"
                onClick={() => setActiveTool('stamp')}
                className={`py-2 px-3 rounded-xl flex flex-col items-center gap-1 border font-semibold text-xs transition ${
                  activeTool === 'stamp'
                    ? 'bg-amber-100 border-amber-400 text-amber-900 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <Smile className="w-5 h-5" />
                Stamp
              </button>
            </div>
          </div>

          {/* Color Selection */}
          {activeTool !== 'eraser' && activeTool !== 'stamp' && (
            <div>
              <h3 className="font-bold text-amber-900 text-sm mb-2">Pencil Colors</h3>
              <div className="grid grid-cols-4 gap-2">
                {PASTEL_COLORS.map((col) => (
                  <button
                    key={col.hex}
                    id={`color-btn-${col.name.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => {
                      setColor(col.hex);
                      setActiveTool('brush');
                    }}
                    className={`w-10 h-10 rounded-full transition relative ${col.tailwind} border-2 ${
                      color === col.hex && activeTool === 'brush'
                        ? 'border-slate-800 scale-110 shadow-md ring-2 ring-amber-300'
                        : 'border-white hover:scale-105'
                    }`}
                    title={col.name}
                  >
                    {color === col.hex && activeTool === 'brush' && (
                      <span className="absolute inset-0 flex items-center justify-center text-white drop-shadow font-bold text-xs">
                        ✓
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stamp Selector */}
          {activeTool === 'stamp' && (
            <div className="animate-fade-in">
              <h3 className="font-bold text-amber-900 text-sm mb-2 flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-500" /> Choose Sticker Stamp
              </h3>
              <div className="grid grid-cols-5 gap-2">
                {STAMPS.map((stamp) => (
                  <button
                    key={stamp}
                    id={`stamp-btn-${stamp}`}
                    onClick={() => setSelectedStamp(stamp)}
                    className={`w-10 h-10 flex items-center justify-center text-2xl rounded-xl transition ${
                      selectedStamp === stamp
                        ? 'bg-amber-100 border-2 border-amber-400 scale-110 shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {stamp}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Brush Size Slider */}
          <div>
            <div className="flex justify-between font-bold text-amber-900 text-sm mb-1">
              <span>{activeTool === 'stamp' ? 'Sticker Size' : 'Brush Size'}</span>
              <span>{lineWidth}px</span>
            </div>
            <input
              id="brush-size-slider"
              type="range"
              min="4"
              max="40"
              value={lineWidth}
              onChange={(e) => setLineWidth(Number(e.target.value))}
              className="w-full h-2 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-center mt-3 p-2 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              {activeTool === 'stamp' ? (
                <span style={{ fontSize: `${lineWidth * 2}px` }} className="transition-all duration-75">
                  {selectedStamp}
                </span>
              ) : (
                <div
                  className="rounded-full transition-all duration-75"
                  style={{
                    width: `${lineWidth}px`,
                    height: `${lineWidth}px`,
                    backgroundColor: activeTool === 'eraser' ? '#cbd5e1' : color,
                  }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Canvas Board */}
        <div className="lg:col-span-9 flex flex-col bg-white border-4 border-amber-200 rounded-2xl overflow-hidden shadow-inner relative">
          <canvas
            id="storybook-drawing-canvas"
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className="flex-1 cursor-crosshair touch-none bg-white"
          />
          {/* Canvas Tip */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-amber-100/90 text-amber-900 font-semibold px-4 py-1 rounded-full text-xs pointer-events-none shadow-sm">
            {activeTool === 'stamp' ? 'Tap on the canvas to stamp stickers!' : 'Hold and drag your finger/mouse to draw!'}
          </div>
        </div>
      </div>
    </div>
  );
}
