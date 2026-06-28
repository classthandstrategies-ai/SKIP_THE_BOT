import LogoBadge from './LogoBadge';

export default function CompanyRow({ company, isExpanded, onToggle }) {
  const domain = company.domain || company.name.toLowerCase().replace(/\s+/g, '');

  return (
    <div className="border-b border-[--color-carbon-ink]">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-start gap-3 bg-transparent hover:bg-[#fffaf8] transition-colors text-left"
      >
        <div className="flex-shrink-0 mt-1">
          <LogoBadge companyName={company.name} domain={domain} />
        </div>
        <div className="flex-1 min-w-0">
          <h3
            className="text-[--text-caption] font-bold text-[--color-carbon-ink]"
            style={{ fontFamily: 'var(--font-helvetica)' }}
          >
            {company.name}
          </h3>
          {company.trick && (
            <p
              className="text-[--text-nano] leading-[--leading-nano] text-[--color-fossil-gray] mt-1 truncate"
              style={{ fontFamily: 'var(--font-helvetica)' }}
            >
              {company.trick}
            </p>
          )}
        </div>
        <div className="flex-shrink-0 text-[--text-caption] text-[--color-fossil-gray]">
          {isExpanded ? '−' : '+'}
        </div>
      </button>

      {isExpanded && (
        <div className="px-4 py-4 bg-[#fffaf8] border-t border-[--color-carbon-ink]">
          {company.trickSteps && company.trickSteps.length > 0 && (
            <div className="mb-4">
              <h4
                className="text-[--text-caption] font-bold text-[--color-carbon-ink] mb-2"
                style={{ fontFamily: 'var(--font-helvetica)' }}
              >
                Steps
              </h4>
              <ol
                className="list-decimal list-inside space-y-1 text-[--text-nano] leading-[--leading-nano] text-[--color-carbon-ink]"
                style={{ fontFamily: 'var(--font-helvetica)' }}
              >
                {company.trickSteps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>
          )}

          {company.phone && (
            <div className="mb-4">
              <h4
                className="text-[--text-caption] font-bold text-[--color-carbon-ink] mb-1"
                style={{ fontFamily: 'var(--font-helvetica)' }}
              >
                Phone
              </h4>
              <a
                href={`tel:${company.phone}`}
                className="text-[--text-caption] text-[--color-signal-blue] underline"
                style={{ fontFamily: 'var(--font-helvetica)' }}
              >
                {company.phone}
              </a>
            </div>
          )}

          {company.notes && (
            <div className="mb-4">
              <h4
                className="text-[--text-caption] font-bold text-[--color-carbon-ink] mb-1"
                style={{ fontFamily: 'var(--font-helvetica)' }}
              >
                Notes
              </h4>
              <p
                className="text-[--text-nano] leading-[--leading-nano] text-[--color-fossil-gray]"
                style={{ fontFamily: 'var(--font-helvetica)' }}
              >
                {company.notes}
              </p>
            </div>
          )}

          {company.avgHoldTime && (
            <div>
              <p
                className="text-[--text-nano] leading-[--leading-nano] text-[--color-fossil-gray]"
                style={{ fontFamily: 'var(--font-helvetica)' }}
              >
                Avg hold time: {company.avgHoldTime}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
