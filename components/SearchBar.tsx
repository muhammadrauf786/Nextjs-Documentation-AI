"use client";
import { useState, useRef, useEffect } from 'react';
import { useChat } from 'ai/react';
import { Search, Loader2, X, Sparkles } from 'lucide-react';

export default function SearchBar() {
    const [isOpen, setIsOpen] = useState(false);
    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat();
    const inputRef = useRef<HTMLInputElement>(null);

    // Focus input when opened
    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    return (
        <div className="relative w-full max-w-2xl mx-auto">
            {/* Trigger Button */}
            <button 
                onClick={() => setIsOpen(true)}
                className="w-full flex items-center justify-between px-4 py-3 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-400 hover:shadow-md transition-all text-slate-400 group"
            >
                <div className="flex items-center gap-2">
                    <Search className="w-5 h-5 group-hover:text-indigo-500 transition-colors" />
                    <span>Ask AI or search documentation...</span>
                </div>
                <div className="flex items-center gap-1">
                    <kbd className="px-2 py-1 bg-slate-100 rounded text-xs font-mono border border-slate-200">Ctrl</kbd>
                    <kbd className="px-2 py-1 bg-slate-100 rounded text-xs font-mono border border-slate-200">K</kbd>
                </div>
            </button>

            {/* AI Search Modal */}
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-900/50 backdrop-blur-sm">
                    <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
                        
                        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                            <Sparkles className="w-5 h-5 text-indigo-500" />
                            <form onSubmit={handleSubmit} className="flex-1">
                                <input
                                    ref={inputRef}
                                    value={input}
                                    onChange={handleInputChange}
                                    placeholder="Ask anything about the docs..."
                                    className="w-full focus:outline-none text-lg text-slate-800 placeholder-slate-400"
                                />
                            </form>
                            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
                            {messages.length === 0 ? (
                                <div className="h-40 flex flex-col items-center justify-center text-slate-400 space-y-2">
                                    <Search className="w-8 h-8 opacity-20" />
                                    <p>Try asking: "How do I setup routing?"</p>
                                </div>
                            ) : (
                                messages.map(m => (
                                    <div key={m.id} className={\`flex gap-4 \${m.role === 'user' ? 'justify-end' : 'justify-start'}\`}>
                                        <div className={\`max-w-[85%] rounded-2xl p-4 \${
                                            m.role === 'user' 
                                                ? 'bg-indigo-600 text-white rounded-tr-sm shadow-md' 
                                                : 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm'
                                        }\`}>
                                            <p className="leading-relaxed whitespace-pre-wrap">{m.content}</p>
                                        </div>
                                    </div>
                                ))
                            )}
                            
                            {isLoading && (
                                <div className="flex gap-4 justify-start">
                                    <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center gap-3 text-slate-500">
                                        <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                                        <span>AI is reading the docs...</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
