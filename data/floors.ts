export type Floor = {
  id: string;
  region_id: string;
  floor_number: number;
  name: string;
  created_at: string;
};

/**
 * Floors for each parking region in Kohima.
 * Each floor in a multi-storey building maps to a section later.
 *
 * region_id values reference regions.ts:
 *   region-0001-...-001  →  Naga Bazaar Parking Complex         (3 floors)
 *   region-0001-...-002  →  PHQ Junction Parking Block          (2 floors)
 *   region-0001-...-003  →  Minister's Hill Multi-Level Parking (4 floors)
 *   region-0001-...-004  →  Bayavü Hill Parking Tower           (3 floors)
 *   region-0001-...-005  →  High School Junction Parking Hub    (2 floors)
 */
export const floors: Floor[] = [
  // ─── Naga Bazaar Parking Complex (3 floors) ───────────────────────────────
  {
    id: "floor-0002-4000-8000-000000000001",
    region_id: "region-0001-4000-8000-000000000001",
    floor_number: 0,
    name: "Ground Floor",
    created_at: "2024-01-10T08:10:00+05:30",
  },
  {
    id: "floor-0002-4000-8000-000000000002",
    region_id: "region-0001-4000-8000-000000000001",
    floor_number: 1,
    name: "First Floor",
    created_at: "2024-01-10T08:11:00+05:30",
  },
  {
    id: "floor-0002-4000-8000-000000000003",
    region_id: "region-0001-4000-8000-000000000001",
    floor_number: 2,
    name: "Second Floor",
    created_at: "2024-01-10T08:12:00+05:30",
  },

  // ─── PHQ Junction Parking Block (2 floors) ────────────────────────────────
  {
    id: "floor-0002-4000-8000-000000000004",
    region_id: "region-0001-4000-8000-000000000002",
    floor_number: 0,
    name: "Ground Floor",
    created_at: "2024-01-15T09:10:00+05:30",
  },
  {
    id: "floor-0002-4000-8000-000000000005",
    region_id: "region-0001-4000-8000-000000000002",
    floor_number: 1,
    name: "First Floor",
    created_at: "2024-01-15T09:11:00+05:30",
  },

  // ─── Minister's Hill Multi-Level Parking (4 floors) ──────────────────────
  {
    id: "floor-0002-4000-8000-000000000006",
    region_id: "region-0001-4000-8000-000000000003",
    floor_number: 0,
    name: "Ground Floor",
    created_at: "2024-02-01T08:40:00+05:30",
  },
  {
    id: "floor-0002-4000-8000-000000000007",
    region_id: "region-0001-4000-8000-000000000003",
    floor_number: 1,
    name: "First Floor",
    created_at: "2024-02-01T08:41:00+05:30",
  },
  {
    id: "floor-0002-4000-8000-000000000008",
    region_id: "region-0001-4000-8000-000000000003",
    floor_number: 2,
    name: "Second Floor",
    created_at: "2024-02-01T08:42:00+05:30",
  },
  {
    id: "floor-0002-4000-8000-000000000009",
    region_id: "region-0001-4000-8000-000000000003",
    floor_number: 3,
    name: "Rooftop Level",
    created_at: "2024-02-01T08:43:00+05:30",
  },

  // ─── Bayavü Hill Parking Tower (3 floors) ─────────────────────────────────
  {
    id: "floor-0002-4000-8000-000000000010",
    region_id: "region-0001-4000-8000-000000000004",
    floor_number: 0,
    name: "Ground Floor",
    created_at: "2024-02-20T10:10:00+05:30",
  },
  {
    id: "floor-0002-4000-8000-000000000011",
    region_id: "region-0001-4000-8000-000000000004",
    floor_number: 1,
    name: "First Floor",
    created_at: "2024-02-20T10:11:00+05:30",
  },
  {
    id: "floor-0002-4000-8000-000000000012",
    region_id: "region-0001-4000-8000-000000000004",
    floor_number: 2,
    name: "Second Floor",
    created_at: "2024-02-20T10:12:00+05:30",
  },

  // ─── High School Junction Parking Hub (2 floors) ──────────────────────────
  {
    id: "floor-0002-4000-8000-000000000013",
    region_id: "region-0001-4000-8000-000000000005",
    floor_number: 0,
    name: "Ground Floor",
    created_at: "2024-03-05T07:50:00+05:30",
  },
  {
    id: "floor-0002-4000-8000-000000000014",
    region_id: "region-0001-4000-8000-000000000005",
    floor_number: 1,
    name: "First Floor",
    created_at: "2024-03-05T07:51:00+05:30",
  },

  // ─── Razhu point (2 sections) ──────────────────────────
  {
    id: "floor-0003-2000-9000-000000000017",
    region_id: "region-0002-4100-8030-000000000005",
    floor_number: 0,
    name: "Ground Floor",
    created_at: "2024-03-05T07:50:00+05:30",
  },
];