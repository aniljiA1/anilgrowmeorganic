import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useEffect, useState } from "react";
import { fetchArtworks } from "../api/artworks.api";
import type { Artwork } from "../types/artwork.types";

import { RowSelectionOverlay } from "./RowSelectionOverlay";

const ROWS_PER_PAGE = 10;

export const ArtTable = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [page, setPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);

  // ✅ ONLY IDs ARE STORED
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    loadData(page);
  }, [page]);

  const loadData = async (pageNumber: number) => {
    setLoading(true);
    const res = await fetchArtworks(pageNumber, ROWS_PER_PAGE);
    setArtworks(res.data);
    setTotalRecords(res.pagination.total);
    setLoading(false);
  };

  const onSelectionChange = (e: any) => {
    const pageSelected: Artwork[] = e.value;

    const updated = new Set(selectedIds);

    // Remove current page IDs
    artworks.forEach((row) => updated.delete(row.id));

    // Add newly selected
    pageSelected.forEach((row) => updated.add(row.id));

    setSelectedIds(updated);
  };

  const selectedRows = artworks.filter((row) => selectedIds.has(row.id));

  const handleCustomSelection = (count: number) => {
    // ⚠️ ONLY OPERATE ON CURRENT PAGE
    const updated = new Set(selectedIds);

    artworks.slice(0, count).forEach((row) => {
      updated.add(row.id);
    });

    setSelectedIds(updated);
  };

  return (
    <div className="card">
      <div className="flex justify-content-between mb-3">
        <h3 className="text-xl font-semibold text-gray-800">
          Art Institute Artworks
        </h3>
        <RowSelectionOverlay
          onApply={handleCustomSelection}
          selectedCount={selectedIds.size}
        />
      </div>

      <DataTable
        value={artworks}
        loading={loading}
        paginator
        rows={ROWS_PER_PAGE}
        totalRecords={totalRecords}
        lazy
        first={(page - 1) * ROWS_PER_PAGE}
        onPage={(e) => setPage(e.page + 1)}
        selection={selectedRows}
        onSelectionChange={onSelectionChange}
        dataKey="id"
        selectionMode="checkbox"
      >
        <Column selectionMode="multiple" headerStyle={{ width: "3rem" }} />
        <Column field="title" header="Title" />
        <Column field="place_of_origin" header="Origin" />
        <Column field="artist_display" header="Artist" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Start Date" />
        <Column field="date_end" header="End Date" />
      </DataTable>
    </div>
  );
};
