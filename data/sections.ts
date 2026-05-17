export type Section = {
  id: string;
  floor_id: string;
  name: string;
  boundary_geojson: object | null;
  created_at: string;
};

/**
 * One section per floor. In a multi-storey parking building, each floor
 * is a self-contained section with its own boundary polygon.
 *
 * floor_id values reference floors.ts.
 * Boundary GeoJSON polygons are approximate rectangles around each
 * building's footprint in Kohima (WGS-84 coordinates).
 *
 * Floor → Section mapping:
 *   floor-...-001  Naga Bazaar G/F        → section-...-001
 *   floor-...-002  Naga Bazaar 1/F        → section-...-002
 *   floor-...-003  Naga Bazaar 2/F        → section-...-003
 *   floor-...-004  PHQ Junction G/F       → section-...-004
 *   floor-...-005  PHQ Junction 1/F       → section-...-005
 *   floor-...-006  Minister's Hill G/F    → section-...-006
 *   floor-...-007  Minister's Hill 1/F    → section-...-007
 *   floor-...-008  Minister's Hill 2/F    → section-...-008
 *   floor-...-009  Minister's Hill Roof   → section-...-009
 *   floor-...-010  Bayavü Hill G/F        → section-...-010
 *   floor-...-011  Bayavü Hill 1/F        → section-...-011
 *   floor-...-012  Bayavü Hill 2/F        → section-...-012
 *   floor-...-013  HSJ Hub G/F            → section-...-013
 *   floor-...-014  HSJ Hub 1/F            → section-...-014
 */
export const sections: Section[] = [
  // ─── Naga Bazaar Parking Complex ─────────────────────────────────────────
  {
    id: "sectn-0003-4000-8000-000000000001",
    floor_id: "floor-0002-4000-8000-000000000001",
    name: "Naga Bazaar — Ground Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1084, 25.6698], [94.1092, 25.6698],
        [94.1092, 25.6704], [94.1084, 25.6704],
        [94.1084, 25.6698],
      ]],
    },
    created_at: "2024-01-10T08:20:00+05:30",
  },
  {
    id: "sectn-0003-4000-8000-000000000002",
    floor_id: "floor-0002-4000-8000-000000000002",
    name: "Naga Bazaar — First Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1084, 25.6698], [94.1092, 25.6698],
        [94.1092, 25.6704], [94.1084, 25.6704],
        [94.1084, 25.6698],
      ]],
    },
    created_at: "2024-01-10T08:21:00+05:30",
  },
  {
    id: "sectn-0003-4000-8000-000000000003",
    floor_id: "floor-0002-4000-8000-000000000003",
    name: "Naga Bazaar — Second Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1084, 25.6698], [94.1092, 25.6698],
        [94.1092, 25.6704], [94.1084, 25.6704],
        [94.1084, 25.6698],
      ]],
    },
    created_at: "2024-01-10T08:22:00+05:30",
  },

  // ─── PHQ Junction Parking Block ──────────────────────────────────────────
  {
    id: "sectn-0003-4000-8000-000000000004",
    floor_id: "floor-0002-4000-8000-000000000004",
    name: "PHQ Junction — Ground Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1116, 25.6729], [94.1124, 25.6729],
        [94.1124, 25.6735], [94.1116, 25.6735],
        [94.1116, 25.6729],
      ]],
    },
    created_at: "2024-01-15T09:20:00+05:30",
  },
  {
    id: "sectn-0003-4000-8000-000000000005",
    floor_id: "floor-0002-4000-8000-000000000005",
    name: "PHQ Junction — First Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1116, 25.6729], [94.1124, 25.6729],
        [94.1124, 25.6735], [94.1116, 25.6735],
        [94.1116, 25.6729],
      ]],
    },
    created_at: "2024-01-15T09:21:00+05:30",
  },

  // ─── Minister's Hill Multi-Level Parking ─────────────────────────────────
  {
    id: "sectn-0003-4000-8000-000000000006",
    floor_id: "floor-0002-4000-8000-000000000006",
    name: "Minister's Hill — Ground Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1061, 25.6765], [94.1069, 25.6765],
        [94.1069, 25.6773], [94.1061, 25.6773],
        [94.1061, 25.6765],
      ]],
    },
    created_at: "2024-02-01T08:50:00+05:30",
  },
  {
    id: "sectn-0003-4000-8000-000000000007",
    floor_id: "floor-0002-4000-8000-000000000007",
    name: "Minister's Hill — First Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1061, 25.6765], [94.1069, 25.6765],
        [94.1069, 25.6773], [94.1061, 25.6773],
        [94.1061, 25.6765],
      ]],
    },
    created_at: "2024-02-01T08:51:00+05:30",
  },
  {
    id: "sectn-0003-4000-8000-000000000008",
    floor_id: "floor-0002-4000-8000-000000000008",
    name: "Minister's Hill — Second Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1061, 25.6765], [94.1069, 25.6765],
        [94.1069, 25.6773], [94.1061, 25.6773],
        [94.1061, 25.6765],
      ]],
    },
    created_at: "2024-02-01T08:52:00+05:30",
  },
  {
    id: "sectn-0003-4000-8000-000000000009",
    floor_id: "floor-0002-4000-8000-000000000009",
    name: "Minister's Hill — Rooftop Level",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1061, 25.6765], [94.1069, 25.6765],
        [94.1069, 25.6773], [94.1061, 25.6773],
        [94.1061, 25.6765],
      ]],
    },
    created_at: "2024-02-01T08:53:00+05:30",
  },

  // ─── Bayavü Hill Parking Tower ────────────────────────────────────────────
  {
    id: "sectn-0003-4000-8000-000000000010",
    floor_id: "floor-0002-4000-8000-000000000010",
    name: "Bayavü Hill — Ground Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1144, 25.6751], [94.1152, 25.6751],
        [94.1152, 25.6759], [94.1144, 25.6759],
        [94.1144, 25.6751],
      ]],
    },
    created_at: "2024-02-20T10:20:00+05:30",
  },
  {
    id: "sectn-0003-4000-8000-000000000011",
    floor_id: "floor-0002-4000-8000-000000000011",
    name: "Bayavü Hill — First Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1144, 25.6751], [94.1152, 25.6751],
        [94.1152, 25.6759], [94.1144, 25.6759],
        [94.1144, 25.6751],
      ]],
    },
    created_at: "2024-02-20T10:21:00+05:30",
  },
  {
    id: "sectn-0003-4000-8000-000000000012",
    floor_id: "floor-0002-4000-8000-000000000012",
    name: "Bayavü Hill — Second Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1144, 25.6751], [94.1152, 25.6751],
        [94.1152, 25.6759], [94.1144, 25.6759],
        [94.1144, 25.6751],
      ]],
    },
    created_at: "2024-02-20T10:22:00+05:30",
  },

  // ─── High School Junction Parking Hub ────────────────────────────────────
  {
    id: "sectn-0003-4000-8000-000000000013",
    floor_id: "floor-0002-4000-8000-000000000013",
    name: "High School Junction — Ground Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1098, 25.6679], [94.1106, 25.6679],
        [94.1106, 25.6687], [94.1098, 25.6687],
        [94.1098, 25.6679],
      ]],
    },
    created_at: "2024-03-05T08:00:00+05:30",
  },
  {
    id: "sectn-0003-4000-8000-000000000014",
    floor_id: "floor-0002-4000-8000-000000000014",
    name: "High School Junction — First Floor",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1098, 25.6679], [94.1106, 25.6679],
        [94.1106, 25.6687], [94.1098, 25.6687],
        [94.1098, 25.6679],
      ]],
    },
    created_at: "2024-03-05T08:01:00+05:30",
  },
  
  // ─── Razhu Point ────────────────────────────────────
  {
    id: "sectn-0001-2000-8000-000000000001",
    floor_id: "floor-0003-2000-9000-000000000017",
    name: "Razhu Point Section 01",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1098, 25.6679], [94.1106, 25.6679],
        [94.1106, 25.6687], [94.1098, 25.6687],
        [94.1098, 25.6679],
      ]],
    },
    created_at: "2024-03-05T08:00:00+05:30",
  },
  {
    id: "sectn-0001-2000-8000-000000000002",
    floor_id: "floor-0003-2000-9000-000000000017",
    name: "Razhu Point Section 02",
    boundary_geojson: {
      type: "Polygon",
      coordinates: [[
        [94.1098, 25.6679], [94.1106, 25.6679],
        [94.1106, 25.6687], [94.1098, 25.6687],
        [94.1098, 25.6679],
      ]],
    },
    created_at: "2024-03-05T08:00:00+05:30",
  }
];