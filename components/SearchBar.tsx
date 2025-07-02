'use client';

import { useState, useRef } from 'react';
import { Clipboard, Search, Loader2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (url: string) => void;
  isLoading: boolean;
  platform: 'instagram' | 'youtube';
}

export default function SearchBar({ onSearch, isLoading, platform }: SearchBarProps) {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInputValue(text);
      if (text.trim()) {
        onSearch(text.trim());
      }
    } catch (err) {
      console.error('Failed to read clipboard:', err);
      // Fallback: focus input for manual paste
      inputRef.current?.focus();
    }
  };

  const handleSearch = () => {
    if (inputValue.trim()) {
      onSearch(inputValue.trim());
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      handleSearch();
    }
  };

  const getPlaceholder = () => {
    return platform === 'instagram' 
      ? 'Paste Instagram video URL here...' 
      : 'Paste YouTube video URL here...';
  };

  const shouldShowSearchIcon = inputValue.trim().length > 0 && !isLoading;
  const shouldShowPasteIcon = inputValue.trim().length === 0 && !isLoading;

  return (
    <div className="relative w-full max-w-md">
      {/* Shadow effect */}
      <div className="absolute inset-0 bg-black/20 rounded-xl blur-sm transform translate-x-1 translate-y-1" />
      
      {/* Main container */}
      <div className="relative bg-white rounded-xl shadow-xl overflow-hidden">
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={getPlaceholder()}
          className="w-full px-4 py-4 pr-16 text-gray-700 placeholder-gray-400 text-sm font-medium focus:outline-none"
          disabled={isLoading}
        />
        
        {/* Action button */}
        <button
          onClick={shouldShowPasteIcon ? handlePaste : handleSearch}
          disabled={isLoading}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-theme-gradient-linear p-2.5 rounded-lg text-white hover:shadow-lg transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed hover:scale-105"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : shouldShowSearchIcon ? (
            <Search className="w-5 h-5" />
          ) : (
            <Clipboard className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
}