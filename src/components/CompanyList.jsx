import CompanyRow from './CompanyRow';

export default function CompanyList({
  companies,
  expandedRowId,
  onRowToggle,
  searchText,
  activeCategory,
}) {
  const filtered = companies.filter((company) => {
    const matchesSearch =
      searchText === '' ||
      company.name.toLowerCase().includes(searchText.toLowerCase()) ||
      (company.trick && company.trick.toLowerCase().includes(searchText.toLowerCase()));

    const matchesCategory = activeCategory === null || company.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-[--color-blush-paper]">
      {filtered.length === 0 ? (
        <div className="px-4 py-8 text-center">
          <p
            className="text-[--text-body] text-[--color-fossil-gray]"
            style={{ fontFamily: 'var(--font-copernicus)' }}
          >
            No companies found.
          </p>
        </div>
      ) : (
        filtered.map((company) => (
          <CompanyRow
            key={company.id}
            company={company}
            isExpanded={expandedRowId === company.id}
            onToggle={() => onRowToggle(company.id)}
          />
        ))
      )}
    </div>
  );
}
