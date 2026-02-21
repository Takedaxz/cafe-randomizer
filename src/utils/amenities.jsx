
import React from 'react';
import {
    Wifi, Plug, VolumeX, Utensils,
    Trees, Dog, Car, Snowflake,
    Leaf, Accessibility, Music, Book,
    Baby, Monitor, User
} from 'lucide-react';

export const AMENITIES_MAP = {
    wifi: { label: 'Wi-Fi', icon: <Wifi size={14} /> },
    power: { label: 'Power Outlets', icon: <Plug size={14} /> },
    quiet: { label: 'Quiet', icon: <VolumeX size={14} /> },
    food: { label: 'Food', icon: <Utensils size={14} /> },
    toilet: { label: 'Toilet', icon: <User size={14} /> }, // Using generic User or similar if specific Toilet icon missing
    windows: { label: 'Windows', icon: <Monitor size={14} /> }, // Using Monitor as placeholder, or maybe something else
    outdoor: { label: 'Outdoor Seating', icon: <Trees size={14} /> },
    pet: { label: 'Pet Friendly', icon: <Dog size={14} /> },
    parking: { label: 'Parking', icon: <Car size={14} /> },
    ac: { label: 'Air Conditioning', icon: <Snowflake size={14} /> },
    vegan: { label: 'Vegan Options', icon: <Leaf size={14} /> },
    accessible: { label: 'Wheelchair Accessible', icon: <Accessibility size={14} /> },
    kid: { label: 'Kid Friendly', icon: <Baby size={14} /> },
    music: { label: 'Live Music', icon: <Music size={14} /> },
    books: { label: 'Books/Library', icon: <Book size={14} /> },
};

export const getAmenityIcon = (key) => {
    return AMENITIES_MAP[key]?.icon || null;
};

export const getAmenityLabel = (key) => {
    return AMENITIES_MAP[key]?.label || key;
};
