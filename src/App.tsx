/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Terminal, Copy, Check, Hash, Code, Skull, Monitor, X, ChevronRight, PackageOpen } from 'lucide-react';
import { TERMUX_TOOLS, ToolCategory, TermuxTool } from './data/tools';

const categories: { name: ToolCategory; icon: React.ReactNode }[] = [
  { name: 'All', icon: <Terminal size={18} /> },
  { name: 'Hacking', icon: <Skull size={18} /> },
  { name: 'Programming', icon: <Code size={18} /> },
  { name: 'Utilities', icon: <Hash size={18} /> },
  { name: 'OS', icon: <Monitor size={18} /> },
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ToolCategory>('All');
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [selectedTool, setSelectedTool] = useState<TermuxTool | null>(null);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedTool) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedTool]);

  const filteredTools = TERMUX_TOOLS.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = (commands: string[], id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const textToCopy = commands.join('\n');
    navigator.clipboard.writeText(textToCopy);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans selection:bg-[#238636] selection:text-white pb-12">
      {/* Header */}
      <header className="border-b border-[#30363d] bg-[#161b22] sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#238636] p-2 rounded-lg text-white">
                <Terminal size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Termux Guide</h1>
                <p className="text-sm text-[#8b949e]">All Installation Commands in one place</p>
              </div>
            </div>
            
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-[#8b949e]" />
              </div>
              <input
                type="text"
                placeholder="Search tools... (e.g. nmap, python)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-[#30363d] rounded-md leading-5 bg-[#0d1117] text-[#c9d1d9] placeholder-[#8b949e] focus:outline-none focus:ring-1 focus:ring-[#238636] focus:border-[#238636] sm:text-sm transition-colors"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Category Filters */}
        <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-hide mb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat.name
                  ? 'bg-[#238636] text-white'
                  : 'bg-[#21262d] text-[#c9d1d9] hover:bg-[#30363d]'
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredTools.length > 0 ? (
              filteredTools.map((tool) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  key={tool.id}
                  onClick={() => setSelectedTool(tool)}
                  className="bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden hover:border-[#8b949e] transition-all cursor-pointer group flex flex-col h-full hover:shadow-[0_0_15px_rgba(35,134,54,0.15)] hover:-translate-y-1"
                >
                  <div className="p-5 border-b border-[#30363d] flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold text-white group-hover:text-[#2ea043] transition-colors">{tool.name}</h3>
                      <span className="text-xs px-2 py-1 rounded bg-[#21262d] text-[#8b949e] border border-[#30363d]">
                        {tool.category}
                      </span>
                    </div>
                    <p className="text-sm text-[#8b949e] line-clamp-2">{tool.description}</p>
                  </div>
                  
                  <div className="bg-[#0d1117] p-4 flex justify-between items-center bg-opacity-70">
                    <div className="flex items-center text-xs text-[#8b949e]">
                      <Terminal size={14} className="mr-1.5" />
                      {tool.commands.length} Commands
                    </div>
                    <div className="text-xs font-medium text-[#2ea043] flex items-center opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                      View details <ChevronRight size={14} className="ml-1" />
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-20 text-center"
              >
                <div className="bg-[#21262d] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-[#8b949e]">
                  <Search size={24} />
                </div>
                <h3 className="text-lg font-medium text-white mb-2">No tools found</h3>
                <p className="text-[#8b949e]">Try searching with a different keyword or category.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Tool Detail Modal */}
      <AnimatePresence>
        {selectedTool && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTool(null)}
              className="absolute inset-0 bg-[#000000a0] backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-2xl bg-[#161b22] border border-[#30363d] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-full"
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center p-6 border-b border-[#30363d] bg-[#161b22] sticky top-0 z-10 shrink-0">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-2xl font-bold text-white">{selectedTool.name}</h2>
                    <span className="text-xs px-2 py-1 rounded bg-[#21262d] text-[#8b949e] border border-[#30363d]">
                      {selectedTool.category}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedTool(null)}
                  className="p-2 -mr-2 text-[#8b949e] hover:text-white hover:bg-[#21262d] rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto">
                <div className="space-y-6">
                  {/* Description */}
                  <div>
                    <h3 className="text-sm font-medium text-[#8b949e] uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Hash size={16} /> Description
                    </h3>
                    <p className="text-[#c9d1d9] leading-relaxed text-base">
                      {selectedTool.description}
                    </p>
                  </div>

                  {/* Dependencies */}
                  {selectedTool.dependencies && selectedTool.dependencies.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-[#8b949e] uppercase tracking-wider mb-3 flex items-center gap-2">
                        <PackageOpen size={16} /> Required Packages
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedTool.dependencies.map((dep, index) => (
                          <span key={index} className="px-3 py-1.5 rounded-full bg-[#238636]/10 border border-[#238636]/30 text-[#2ea043] text-sm flex items-center gap-1.5">
                            <Terminal size={12} /> {dep}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Commands */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-sm font-medium text-[#8b949e] uppercase tracking-wider flex items-center gap-2">
                        <Code size={16} /> Installation Commands
                      </h3>
                      <button
                        onClick={(e) => handleCopy(selectedTool.commands, selectedTool.id, e)}
                        className="flex items-center gap-1.5 text-sm font-medium text-[#c9d1d9] hover:text-white transition-colors bg-[#21262d] hover:bg-[#30363d] px-3 py-1.5 rounded-md border border-[#30363d]"
                      >
                        {copiedIndex === selectedTool.id ? (
                          <>
                            <Check size={16} className="text-[#2ea043]" />
                            <span className="text-[#2ea043]">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={16} />
                            Copy All
                          </>
                        )}
                      </button>
                    </div>
                    
                    <div className="bg-[#0d1117] rounded-xl border border-[#30363d] overflow-hidden">
                      <div className="relative group">
                        <div className="absolute left-0 top-0 bottom-0 w-10 flex flex-col items-end pt-4 pr-3 select-none border-r border-[#30363d] bg-[#161b22]/50">
                          {selectedTool.commands.map((_, i) => (
                            <span key={i} className="text-sm text-[#484f58] leading-7 font-mono">${'\u00A0'}</span>
                          ))}
                        </div>
                        <pre className="pl-14 py-4 pr-4 text-base font-mono text-[#7ee787] overflow-x-auto leading-7">
                          <code>
                            {selectedTool.commands.map((cmd, i) => (
                              <div key={i}>{cmd}</div>
                            ))}
                          </code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
