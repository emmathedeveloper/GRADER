const RATINGS = [5, 4, 3, 2, 1] as const

type AffectiveReportProps = {
    virtues: string[],
}

const AffectiveReport = ({ virtues }: AffectiveReportProps) => {
    return (
        <table className="w-full flex-1 border-collapse border border-blue-700 text-xs text-blue-950">
            <thead>
                <tr className="border-b border-blue-700 bg-blue-300/50">
                    <th className="border-r border-blue-700 px-2 py-1 text-left font-semibold">
                        TRAITS
                    </th>
                    {RATINGS.map(rating => (
                        <th
                            key={rating}
                            className="w-8 border-r border-blue-700 py-1 text-center font-semibold last:border-r-0"
                        >
                            {rating}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {virtues.map((virtue, index) => (
                    <tr key={`${virtue}-${index}`} className="border-b border-blue-700 last:border-b-0">
                        <td className="border-r border-blue-700 px-2 py-1 font-medium">
                            {virtue}
                        </td>
                        {RATINGS.map(rating => (
                            <td
                                key={rating}
                                className="h-6 border-r border-blue-700 last:border-r-0"
                            />
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default AffectiveReport;
