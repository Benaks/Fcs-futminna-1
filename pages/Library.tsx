
import React, { useState } from 'react';
import { Search, BookOpen, Download, Filter, Bookmark, ArrowRight, ExternalLink } from 'lucide-react';
import { Book } from '../types';

const SAMPLE_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Purpose Driven Life',
    author: 'Rick Warren',
    description: 'A blueprint for Christian living in the 21st century—a lifestyle based on God\'s eternal purposes, not cultural values.',
    category: 'Spiritual Growth',
    coverUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '2',
    title: 'Mere Christianity',
    author: 'C.S. Lewis',
    description: 'A classic of Christian apologetics, based upon a series of radio broadcasts made between 1941 and 1944.',
    category: 'Theology',
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '3',
    title: 'Knowledge of the Holy',
    author: 'A.W. Tozer',
    description: 'A classic of Christian testimony and devotion, focusing on the attributes of God.',
    category: 'Theology',
    coverUrl: 'https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '4',
    title: 'The Practice of the Presence of God',
    author: 'Brother Lawrence',
    description: 'A collection of letters and transcripts of conversations compiled by Father Joseph de Beaufort.',
    category: 'Prayer',
    coverUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '5',
    title: 'Desiring God',
    author: 'John Piper',
    description: 'Christian hedonism? Discover how God is most glorified in us when we are most satisfied in him.',
    category: 'Spiritual Growth',
    coverUrl: 'https://images.unsplash.com/photo-1491841573634-28140fc7ced7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '6',
    title: 'The Hiding Place',
    author: 'Corrie ten Boom',
    description: 'The story of a Dutch family that helped Jews escape the Nazis during WWII.',
    category: 'Biography',
    coverUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
  }
];

const Library: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Spiritual Growth', 'Theology', 'Prayer', 'Biography', 'Leadership'];

  const filteredBooks = SAMPLE_BOOKS.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || book.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <section className="bg-indigo-900 py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-poppins font-bold mb-6">E-Library</h1>
          <p className="text-indigo-200 text-lg max-w-2xl mx-auto leading-relaxed">
            Nourish your soul and sharpen your mind. Access a curated collection of Christian classics and contemporary literature.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-12 flex flex-col lg:flex-row justify-between items-center gap-6 border border-gray-100">
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by title or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 w-full lg:w-auto no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat 
                  ? 'bg-primary text-white shadow-lg shadow-emerald-100' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Section (Optional - only if no search/filter) */}
        {searchQuery === '' && activeCategory === 'All' && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-indigo-900 mb-8 flex items-center">
              <Bookmark className="mr-2 text-primary" size={24} /> Featured Reading
            </h2>
            <div className="bg-gradient-to-br from-primary to-emerald-700 rounded-[3rem] p-8 md:p-12 text-white flex flex-col md:flex-row gap-12 items-center relative overflow-hidden shadow-2xl">
              <div className="relative z-10 w-48 md:w-64 flex-shrink-0 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src={SAMPLE_BOOKS[0].coverUrl} alt="Featured book" className="w-full rounded-xl" />
              </div>
              <div className="relative z-10 flex-grow text-center md:text-left">
                <span className="bg-white/20 backdrop-blur px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 inline-block">Book of the Month</span>
                <h3 className="text-3xl md:text-4xl font-poppins font-bold mb-4">{SAMPLE_BOOKS[0].title}</h3>
                <p className="text-emerald-50 text-lg mb-8 leading-relaxed max-w-xl">
                  Discover your true identity and purpose in this life-changing masterpiece by Rick Warren. Join millions who have transformed their walk with God.
                </p>
                <button className="bg-white text-primary px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-xl mx-auto md:mx-0">
                  <BookOpen size={20} /> Read Online <ArrowRight size={18} />
                </button>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full -mr-32 -mt-32"></div>
            </div>
          </div>
        )}

        {/* Book Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredBooks.map((book) => (
            <div key={book.id} className="bg-white group rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="h-64 relative overflow-hidden p-6 bg-gray-50 flex items-center justify-center">
                <div className="w-32 shadow-xl group-hover:scale-110 transition-transform duration-500">
                  <img src={book.coverUrl} alt={book.title} className="w-full rounded shadow-md" />
                </div>
                <div className="absolute top-4 right-4">
                   <button className="bg-white/80 hover:bg-white p-2 rounded-full text-gray-400 hover:text-primary transition-colors shadow-sm">
                      <Bookmark size={16} />
                   </button>
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex-grow">
                  <span className="text-xs font-bold text-primary bg-emerald-50 px-3 py-1 rounded-full mb-3 inline-block">
                    {book.category}
                  </span>
                  <h3 className="text-lg font-bold text-indigo-900 mb-1 group-hover:text-primary transition-colors">{book.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">by {book.author}</p>
                  <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">
                    {book.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2">
                  <button className="flex-grow bg-primary/10 text-primary font-bold text-xs py-3 rounded-xl hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2">
                    <BookOpen size={14} /> Read Now
                  </button>
                  <button className="bg-gray-100 text-gray-400 p-3 rounded-xl hover:bg-indigo-900 hover:text-white transition-all">
                    <Download size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredBooks.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-gray-200">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
              <BookOpen size={40} />
            </div>
            <h3 className="text-xl font-bold text-indigo-900 mb-2">No books found</h3>
            <p className="text-gray-500">Try adjusting your search terms or category filters.</p>
            <button 
              onClick={() => {setSearchQuery(''); setActiveCategory('All');}}
              className="mt-6 text-primary font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Suggested Reading Footer */}
      <section className="mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-50 rounded-[3rem] p-12 text-center border border-indigo-100">
           <h2 className="text-2xl font-bold text-indigo-900 mb-4">Request a Book</h2>
           <p className="text-gray-600 max-w-xl mx-auto mb-8">
             Can't find a specific Christian book? Let us know, and we'll do our best to add it to our digital library.
           </p>
           <button className="bg-indigo-900 text-white px-8 py-4 rounded-full font-bold hover:opacity-90 transition-all flex items-center gap-2 mx-auto">
             <ExternalLink size={18} /> Submit Request
           </button>
        </div>
      </section>
    </div>
  );
};

export default Library;
