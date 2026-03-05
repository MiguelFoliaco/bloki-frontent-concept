import { useMemo, useState } from "react";

type Header<T> = {
    key: keyof T;
    title: string;
};

type Props<T> = {
    headers: Header<T>[];
    data: T[];
    pageSize?: number;
};
//TODO: Falta agregar props para controlar que acción realizar por fila como se ve en el diseño de figma, [ver, editar, eliminar]
export function Table<T extends Record<string, unknown>>({
    headers,
    data,
    pageSize = 10
}: Props<T>) {

    const [page, setPage] = useState(1);

    const totalPages = Math.ceil(data.length / pageSize);

    const paginatedData = useMemo(() => {
        const start = (page - 1) * pageSize;
        return data.slice(start, start + pageSize);
    }, [data, page, pageSize]);

    return (
        <div className="w-[50%] mt-2">

            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                <table className="table border-base-300 border">

                    <thead className="bg-base-300">
                        <tr>
                            {headers.map((h) => (
                                <th key={String(h.key)}>
                                    {h.title}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {paginatedData.map((row, i) => (
                            <tr key={i}>
                                {headers.map((h) => (
                                    <td key={String(h.key)}>
                                        {row[h.key] as React.ReactNode}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

            {/* Pagination */}

            <div className="flex justify-center gap-2 mt-3">

                <button
                    className="btn btn-sm"
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                >
                    Prev
                </button>

                <span className="flex items-center px-2">
                    {page} / {totalPages}
                </span>

                <button
                    className="btn btn-sm"
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => p + 1)}
                >
                    Next
                </button>

            </div>

        </div>
    );
}