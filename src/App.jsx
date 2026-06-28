import { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryChips from './components/CategoryChips';
import CompanyList from './components/CompanyList';
import SuggestForm from './components/SuggestForm';
import Footer from './components/Footer';
import companies from './data/companies.json';

export default function App() {
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [expandedRowId, setExpandedRowId] = useState(null);

  const handleRowToggle = (rowId) => {
    setExpandedRowId(expandedRowId === rowId ? null : rowId);
  };

  return (
    <div className="min-h-screen bg-[--color-blush-paper]">
      <Header />
      <SearchBar value={searchText} onChange={setSearchText} />
      <CategoryChips activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <CompanyList
        companies={companies}
        expandedRowId={expandedRowId}
        onRowToggle={handleRowToggle}
        searchText={searchText}
        activeCategory={activeCategory}
      />
      <SuggestForm />
      <Footer />
    </div>
  );
}
