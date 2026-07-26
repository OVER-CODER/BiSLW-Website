interface TableProps {
  headers: string[]
  rows: (string | number | React.ReactNode)[][]
  highlightRow?: number   // 0-indexed row to highlight
  highlightRows?: number[]
  caption?: string
  className?: string
  centerFrom?: number     // column index from which to center-align
  directionHints?: string[] // '↑' or '↓' per column header
}

export default function ResearchTable({
  headers,
  rows,
  highlightRow,
  highlightRows = [],
  caption,
  className = '',
  centerFrom = 1,
}: TableProps) {
  const highlighted = new Set([
    ...(highlightRow !== undefined ? [highlightRow] : []),
    ...highlightRows,
  ])

  return (
    <div className={`w-full overflow-x-auto ${className}`}>
      <table className="research-table tabular-nums" aria-label={caption}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                scope="col"
                className={i >= centerFrom ? 'text-center' : ''}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className={highlighted.has(ri) ? 'highlighted' : ''}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={ci >= centerFrom ? 'text-center font-mono text-xs' : ''}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && (
        <p className="mt-2 text-xs text-text-tertiary text-center">{caption}</p>
      )}
    </div>
  )
}
