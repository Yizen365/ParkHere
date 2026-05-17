import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type SlotStatus = "available" | "selected" | "reserved" | "occupied" | "maintenance";

interface Region {
    id: string;
    name: string;
    city: string;
    center_latitude: number;
    center_longitude: number;
    created_at: string;
}

interface Section {
    id: string;
    floor_id: string;
    name: string;
    boundary_geojson: {
        type: "Polygon" | "MultiPolygon";
        coordinates: number[][][];
    } | null;
    created_at: string;
}

interface Floor {
    id: string;
    region_id: string;
    floor_number: number;
    name: string;
    created_at: string;
}

interface Slot {
    id: string;
    section_id: string;
    floor_id: string;
    slot_number: string;
    latitude: number;
    longitude: number;
    status: SlotStatus;
    is_active: boolean;
    current_reservation_id: string | null;
    updated_by: string | null;
    updated_at: string;
    created_at: string;
}

interface SlotsDataProps {
    region: Region;
    sections: Section[];
    floors: Floor[];
    slots: Slot[];
    onClose?: () => void;
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function slotBg(status: SlotStatus): string {
    switch (status) {
        case "available": return "#1a2e1a";
        case "selected": return "#1d4ed8";
        case "reserved": return "#3b1a10";
        case "occupied": return "#222";
        case "maintenance": return "#2a2010";
    }
}

function slotBorder(status: SlotStatus): string {
    switch (status) {
        case "available": return "#4ade80";
        case "selected": return "#60a5fa";
        case "reserved": return "#fb923c";
        case "occupied": return "#444";
        case "maintenance": return "#ca8a04";
    }
}

function slotTextColor(status: SlotStatus): string {
    switch (status) {
        case "available": return "#4ade80";
        case "selected": return "#93c5fd";
        case "reserved": return "#fb923c";
        case "occupied": return "#666";
        case "maintenance": return "#ca8a04";
    }
}

function isSlotSelectable(status: SlotStatus): boolean {
    return status === "available" || status === "selected";
}

function LegendDot({ status, label }: { status: SlotStatus; label: string }) {
    return (
        <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: slotBg(status), borderColor: slotBorder(status) }]} />
            <Text style={styles.legendLabel}>{label}</Text>
        </View>
    );
}

// ── Component ──────────────────────────────────────────────────────────────────

const SlotsData = ({ region, sections, floors, slots, onClose }: SlotsDataProps) => {
    // Floors for this region, sorted
    const regionFloors = floors
        .filter((f) => f.region_id === region.id)
        .sort((a, b) => a.floor_number - b.floor_number);

    const isMultiFloor = regionFloors.length > 1;

    // ── Multi-floor: user picks a floor; section is 1-to-1 with floor
    const [selectedFloor, setSelectedFloor] = useState<Floor | null>(
        regionFloors[0] ?? null
    );

    // ── Single-floor: user picks a section directly
    const singleFloor = isMultiFloor ? null : (regionFloors[0] ?? null);
    const singleFloorSections = singleFloor
        ? sections.filter((s) => s.floor_id === singleFloor.id)
        : [];

    const [selectedSection, setSelectedSection] = useState<Section | null>(
        singleFloorSections[0] ?? null
    );

    // The "active section" depends on the mode
    const activeSection: Section | null = isMultiFloor
        ? (sections.find((s) => s.floor_id === selectedFloor?.id) ?? null)
        : selectedSection;

    const [slotList, setSlotList] = useState<Slot[]>(
        slots.filter((s) => s.section_id === activeSection?.id)
    );

    const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);

    // Reset everything when region changes
    useEffect(() => {
        const newFloors = floors
            .filter((f) => f.region_id === region.id)
            .sort((a, b) => a.floor_number - b.floor_number);
        const newIsMultiFloor = newFloors.length > 1;

        if (newIsMultiFloor) {
            setSelectedFloor(newFloors[0] ?? null);
            setSelectedSection(null);
        } else {
            setSelectedFloor(null);
            const newSingleFloor = newFloors[0] ?? null;
            const newSections = newSingleFloor
                ? sections.filter((s) => s.floor_id === newSingleFloor.id)
                : [];
            setSelectedSection(newSections[0] ?? null);
        }
        setSelectedSlotId(null);
    }, [region.id]);

    // Reload slots when active section changes
    useEffect(() => {
        const newSlots = slots.filter((s) => s.section_id === activeSection?.id);
        setSlotList(newSlots);
        setSelectedSlotId(null);
    }, [activeSection?.id]);

    const handleFloorPress = (f: Floor) => {
        if (f.id === selectedFloor?.id) return;
        setSelectedFloor(f);
    };

    const handleSectionPress = (sec: Section) => {
        if (sec.id === selectedSection?.id) return;
        setSelectedSection(sec);
    };

    const handleSlotPress = (slotId: string) => {
        const slot = slotList.find((s) => s.id === slotId);
        if (!slot || !isSlotSelectable(slot.status)) return;

        setSlotList((prev) =>
            prev.map((s) => {
                if (s.id === selectedSlotId && s.status === "selected")
                    return { ...s, status: "available" as SlotStatus };
                if (s.id === slotId)
                    return { ...s, status: "selected" as SlotStatus };
                return s;
            })
        );
        setSelectedSlotId(slotId);
    };

    const currentSelected = slotList.find((s) => s.status === "selected");
    const availableCount = slotList.filter((s) => s.status === "available").length;
    const totalCount = slotList.length;

    return (
        <View style={styles.card}>
            {/* ── Region header ──────────────────────────────────────── */}
            <View style={styles.regionHeader}>
                {onClose && (
                    <TouchableOpacity
                        style={styles.closeBtn}
                        onPress={onClose}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                        <Text style={styles.closeBtnText}>✕</Text>
                    </TouchableOpacity>
                )}
                <View style={styles.regionHeaderLeft}>
                    <Text style={styles.regionName}>{region.name}</Text>
                    <Text style={styles.regionCity}>{region.city}</Text>
                </View>
                <View style={styles.availabilityBadge}>
                    <Text style={styles.availabilityCount}>{availableCount}</Text>
                    <Text style={styles.availabilityLabel}>/ {totalCount} free</Text>
                </View>
            </View>
            <ScrollView
                showsVerticalScrollIndicator={false}
                nestedScrollEnabled
                contentContainerStyle={styles.scrollContent}
            >


                {/* ── Floor picker (multi-floor only) ────────────────────── */}
                {isMultiFloor && (
                    <>
                        <Text style={styles.pickerLabel}>FLOOR</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.chipScroll}
                            contentContainerStyle={styles.chipScrollContent}
                            nestedScrollEnabled
                        >
                            {regionFloors.map((f) => {
                                const isActive = selectedFloor?.id === f.id;
                                const floorSection = sections.find((sec) => sec.floor_id === f.id);
                                const floorAvailable = floorSection
                                    ? slots.filter(
                                        (s) => s.section_id === floorSection.id && s.status === "available"
                                    ).length
                                    : 0;
                                return (
                                    <TouchableOpacity
                                        key={f.id}
                                        style={[styles.chip, isActive && styles.chipActive]}
                                        onPress={() => handleFloorPress(f)}
                                    >
                                        <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                                            {f.name}
                                        </Text>
                                        {floorAvailable > 0 && (
                                            <View style={[styles.floorBadge, isActive && styles.floorBadgeActive]}>
                                                <Text style={[styles.floorBadgeText, isActive && styles.floorBadgeTextActive]}>
                                                    {floorAvailable}
                                                </Text>
                                            </View>
                                        )}
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                    </>
                )}

                {/* ── Section picker (single-floor with multiple sections) ─ */}
                {!isMultiFloor && singleFloorSections.length > 1 && (
                    <>
                        <Text style={styles.pickerLabel}>SECTION</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.chipScroll}
                            contentContainerStyle={styles.chipScrollContent}
                            nestedScrollEnabled
                        >
                            {singleFloorSections.map((sec) => {
                                const isActive = selectedSection?.id === sec.id;
                                const secAvailable = slots.filter(
                                    (s) => s.section_id === sec.id && s.status === "available"
                                ).length;
                                return (
                                    <TouchableOpacity
                                        key={sec.id}
                                        style={[styles.chip, isActive && styles.chipActive]}
                                        onPress={() => handleSectionPress(sec)}
                                    >
                                        <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                                            {sec.name}
                                        </Text>
                                        {secAvailable > 0 && (
                                            <View style={[styles.floorBadge, isActive && styles.floorBadgeActive]}>
                                                <Text style={[styles.floorBadgeText, isActive && styles.floorBadgeTextActive]}>
                                                    {secAvailable}
                                                </Text>
                                            </View>
                                        )}
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                    </>
                )}

                {/* ── Active section label + legend ──────────────────────── */}
                {activeSection && (
                    <Text style={styles.pickerLabel}>
                        {activeSection.name.toUpperCase()} — CHOOSE A SLOT
                    </Text>
                )}

                <View style={styles.legend}>
                    <LegendDot status="available" label="Available" />
                    <LegendDot status="selected" label="Selected" />
                    <LegendDot status="reserved" label="Reserved" />
                    <LegendDot status="occupied" label="Occupied" />
                    <LegendDot status="maintenance" label="Maintenance" />
                </View>

                {/* ── Slot grid ──────────────────────────────────────────── */}
                {slotList.length === 0 ? (
                    <Text style={styles.emptyText}>No slots found.</Text>
                ) : (
                    <View style={styles.grid}>
                        {slotList.map((slot) => (
                            <TouchableOpacity
                                key={slot.id}
                                style={[
                                    styles.slotCard,
                                    {
                                        backgroundColor: slotBg(slot.status),
                                        borderColor: slotBorder(slot.status),
                                    },
                                ]}
                                onPress={() => handleSlotPress(slot.id)}
                                activeOpacity={isSlotSelectable(slot.status) ? 0.75 : 1}
                            >
                                <Text style={[styles.slotId, { color: slotTextColor(slot.status) }]}>
                                    {slot.slot_number}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </ScrollView>
           {/* ── Reserve CTA — always visible, outside the scroll ────────── */}
            <View style={styles.ctaContainer}>
                {currentSelected ? (
                    <TouchableOpacity style={styles.reserveBtn} activeOpacity={0.85}>
                        <Text style={styles.reserveBtnText}>
                            Reserve {currentSelected.slot_number} →
                        </Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.reserveBtnDisabled}>
                        <Text style={styles.reserveBtnDisabledText}>
                            Select an available slot
                        </Text>
                    </View>
                )}
            </View>
        </View>
    );
};

// ── Styles ─────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fffffa",
        borderRadius: 20,
        position: "absolute",
        bottom: 13,
        left: 10,
        right: 10,
        borderWidth: 1,
        borderColor: "#2a2a2a",
        maxHeight: "60%", // tighter cap — scroll handles the rest
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 28,
    },
    ctaContainer: {
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 20,
        borderTopWidth: 1,
        borderTopColor: "#f0f0f0",
        backgroundColor: "#fffffa",
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },

    // Close button
    closeBtn: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: "#f0f0f0",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 10,
        borderWidth: 1,
        borderColor: "#ddd",
    },
    closeBtnText: {
        fontSize: 12,
        color: "#555",
        fontWeight: "600",
        lineHeight: 16,
    },

    // Region header
    regionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 7,
        padding: 10
    },
    regionHeaderLeft: {
        flex: 1,
        marginRight: 12,
    },
    regionName: {
        fontSize: 17,
        fontWeight: "700",
        color: "#3b3737",
        marginBottom: 2,
    },
    regionCity: {
        fontSize: 12,
        color: "#666",
    },
    availabilityBadge: {
        flexDirection: "row",
        alignItems: "baseline",
        backgroundColor: "#1a2e1a",
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderWidth: 1,
        borderColor: "#4ade80",
        gap: 2,
    },
    availabilityCount: {
        fontSize: 18,
        fontWeight: "800",
        color: "#4ade80",
    },
    availabilityLabel: {
        fontSize: 11,
        color: "#4ade80",
        fontWeight: "500",
    },

    // Picker labels (shared by floor + section pickers)
    pickerLabel: {
        fontSize: 11,
        fontWeight: "600",
        color: "#555",
        letterSpacing: 1.2,
        marginBottom: 10,
        marginTop: 4,
    },

    // Chips (shared by floor + section pickers)
    chipScroll: {
        marginBottom: 16,
    },
    chipScrollContent: {
        paddingRight: 8,
    },
    chip: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#f0f0f0",
        backgroundColor: "#f0f0f0",
        marginRight: 8,
        gap: 6,
    },
    chipActive: {
        backgroundColor: "#60a5fa",
        borderColor: "#60a5fa",
    },
    chipText: {
        fontSize: 13,
        color: "#aaa",
        fontWeight: "500",
    },
    chipTextActive: {
        color: "#111",
        fontWeight: "700",
    },
    floorBadge: {
        backgroundColor: "#1a2e1a",
        borderRadius: 8,
        paddingHorizontal: 5,
        paddingVertical: 1,
        borderWidth: 1,
        borderColor: "#4ade80",
    },
    floorBadgeActive: {
        backgroundColor: "#dcfce7",
        borderColor: "#16a34a",
    },
    floorBadgeText: {
        fontSize: 10,
        fontWeight: "700",
        color: "#4ade80",
    },
    floorBadgeTextActive: {
        color: "#16a34a",
    },

    // Legend
    legend: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 14,
        flexWrap: "wrap",
    },
    legendItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },
    legendDot: {
        width: 10,
        height: 10,
        borderRadius: 3,
        borderWidth: 1.5,
    },
    legendLabel: {
        fontSize: 11,
        color: "#777",
    },

    // Slot grid — no inner ScrollView; outer ScrollView handles overflow
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginBottom: 16,
    },
    slotCard: {
        width: "22%",
        aspectRatio: 1,
        borderRadius: 10,
        borderWidth: 1.5,
        alignItems: "center",
        justifyContent: "center",
    },
    slotId: {
        fontSize: 10,
        fontWeight: "600",
        textAlign: "center",
    },
    emptyText: {
        color: "#555",
        fontSize: 13,
        textAlign: "center",
        paddingVertical: 20,
    },

    // Reserve button
    reserveBtn: {
        backgroundColor: "#60a5fa",
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: "center",
        marginTop: 4,
    },
    reserveBtnText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#111",
    },
    reserveBtnDisabled: {
        backgroundColor: "#f0f0f0",
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ccc",
        marginTop: 4,
    },
    reserveBtnDisabledText: {
        fontSize: 14,
        fontWeight: "500",
        color: "#444",
    },
});

export default SlotsData;