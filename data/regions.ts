export type Region = {
  id: string;
  name: string;
  city: string;
  center_latitude: number;
  center_longitude: number;
  created_at: string;
};

/**
 * Parking regions within Kohima, Nagaland.
 * Each region represents a distinct multi-storey parking facility
 * or parking zone in a recognisable part of the city.
 *
 * Coordinates are approximate centres of each locality.
 */
export const regions: Region[] = [
  {
    // Naga Bazaar — the main commercial hub of Kohima
    id: "region-0001-4000-8000-000000000001",
    name: "Naga Bazaar Parking Complex",
    city: "Kohima",
    center_latitude: 25.6701,
    center_longitude: 94.1088,
    created_at: "2024-01-10T08:00:00+05:30",
  },
  {
    // Near the DC Court / PHQ Junction — central government area
    id: "region-0001-4000-8000-000000000002",
    name: "PHQ Junction Parking Block",
    city: "Kohima",
    center_latitude: 25.6732,
    center_longitude: 94.1120,
    created_at: "2024-01-15T09:00:00+05:30",
  },
  {
    // New Minister's Hill — administrative / residential area
    id: "region-0001-4000-8000-000000000003",
    name: "Minister's Hill Multi-Level Parking",
    city: "Kohima",
    center_latitude: 25.6769,
    center_longitude: 94.1065,
    created_at: "2024-02-01T08:30:00+05:30",
  },
  {
    // Near the Nagaland State Museum on Bayavü Hill
    id: "region-0001-4000-8000-000000000004",
    name: "Bayavü Hill Parking Tower",
    city: "Kohima",
    center_latitude: 25.6755,
    center_longitude: 94.1148,
    created_at: "2024-02-20T10:00:00+05:30",
  },
  {
    // Near High School Junction — busy transit node
    id: "region-0001-4000-8000-000000000005",
    name: "High School Junction Parking Hub",
    city: "Kohima",
    center_latitude: 25.6683,
    center_longitude: 94.1102,
    created_at: "2024-03-05T07:45:00+05:30",
  },
  {
    // Razhu point
    id: "region-0002-4100-8030-000000000005",
    name: "Razhu Point",
    city: "Kohima",
    center_latitude: 25.6783,
    center_longitude: 94.1103,
    created_at: "2024-03-05T07:45:00+05:30",
  }
];