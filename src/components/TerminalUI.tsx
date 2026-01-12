import React from 'react';
import { Terminal, Minus, Square, X } from 'lucide-react';

interface TerminalUIProps {
    children: React.ReactNode;
    title?: string;
    className?: string;
}

export const TerminalUI = ({ children, title = "root@cyber-portfolio:~", className = "" }: TerminalUIProps) => {
    return (
        <div className={`border-2 border-primary/50 bg-background/90 backdrop-blur-sm rounded-lg overflow-hidden shadow-[0_0_15px_rgba(0,255,65,0.2)] ${className}`}>
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b-2 border-primary/30 bg-primary/5">
                <div className="flex items-center gap-2 text-primary font-mono text-sm">
                    <Terminal size={14} />
                    <span>{title}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Minus size={14} className="text-primary/70 hover:text-primary cursor-pointer" />
                    <Square size={12} className="text-primary/70 hover:text-primary cursor-pointer" />
                    <X size={14} className="text-primary/70 hover:text-red-500 cursor-pointer" />
                </div>
            </div>

            {/* Content */}
            <div className="p-6 font-mono text-primary relative min-h-[300px]">
                {/* Scanline effect overlay */}
                <div className="absolute inset-0 bg-transparent pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] z-20 opacity-20" />
                <div className="relative z-10">
                    {children}
                </div>
            </div>
        </div>
    );
};
