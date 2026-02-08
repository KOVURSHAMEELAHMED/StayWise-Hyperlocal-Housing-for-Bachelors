import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {
  Modal,
  Portal,
  Title,
  Button,
  Divider,
  Chip,
  Text,
  Slider,
  List,
  Checkbox,
} from 'react-native-paper';

const AMENITIES = [
  'Wi-Fi',
  'AC',
  'Food Included',
  'Laundry',
  'Power Backup',
  'Parking',
  'Security',
  'Gym',
  'TV',
  'Geyser',
  'Washing Machine',
  'Fridge',
];

const PROPERTY_TYPES = [
  { label: 'All Types', value: 'all' },
  { label: 'PG/Hostel', value: 'pg' },
  { label: 'Flat', value: 'flat' },
  { label: 'Room', value: 'room' },
  { label: 'Shared Room', value: 'shared' },
];

const GENDER_OPTIONS = [
  { label: 'All', value: 'all' },
  { label: 'Male Only', value: 'male' },
  { label: 'Female Only', value: 'female' },
  { label: 'Co-living', value: 'co-living' },
];

const FilterModal = ({ visible, onDismiss, filters, onApplyFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleAmenityToggle = amenity => {
    setLocalFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handlePriceChange = (values) => {
    setLocalFilters(prev => ({
      ...prev,
      minPrice: values[0],
      maxPrice: values[1],
    }));
  };

  const handleApply = () => {
    onApplyFilters(localFilters);
    onDismiss();
  };

  const handleReset = () => {
    const defaultFilters = {
      minPrice: 0,
      maxPrice: 50000,
      amenities: [],
      propertyType: 'all',
      gender: 'all',
      radius: 5,
    };
    setLocalFilters(defaultFilters);
    onApplyFilters(defaultFilters);
    onDismiss();
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={styles.modalContainer}
      >
        <ScrollView style={styles.scrollView}>
          <Title style={styles.title}>Filters</Title>

          {/* Price Range */}
          <List.Section>
            <List.Subheader>Price Range (₹/month)</List.Subheader>
            <View style={styles.priceContainer}>
              <View style={styles.priceLabels}>
                <Text>₹{localFilters.minPrice}</Text>
                <Text>₹{localFilters.maxPrice}</Text>
              </View>
              <Slider
                value={[localFilters.minPrice, localFilters.maxPrice]}
                onValueChange={handlePriceChange}
                min={0}
                max={50000}
                step={1000}
                style={styles.slider}
              />
            </View>
          </List.Section>

          <Divider style={styles.divider} />

          {/* Property Type */}
          <List.Section>
            <List.Subheader>Property Type</List.Subheader>
            <View style={styles.chipContainer}>
              {PROPERTY_TYPES.map(type => (
                <Chip
                  key={type.value}
                  selected={localFilters.propertyType === type.value}
                  onPress={() =>
                    setLocalFilters(prev => ({
                      ...prev,
                      propertyType: type.value,
                    }))
                  }
                  style={styles.chip}
                  mode="outlined"
                >
                  {type.label}
                </Chip>
              ))}
            </View>
          </List.Section>

          <Divider style={styles.divider} />

          {/* Gender Preference */}
          <List.Section>
            <List.Subheader>Gender Preference</List.Subheader>
            <View style={styles.chipContainer}>
              {GENDER_OPTIONS.map(option => (
                <Chip
                  key={option.value}
                  selected={localFilters.gender === option.value}
                  onPress={() =>
                    setLocalFilters(prev => ({
                      ...prev,
                      gender: option.value,
                    }))
                  }
                  style={styles.chip}
                  mode="outlined"
                >
                  {option.label}
                </Chip>
              ))}
            </View>
          </List.Section>

          <Divider style={styles.divider} />

          {/* Amenities */}
          <List.Section>
            <List.Subheader>Amenities</List.Subheader>
            <View style={styles.amenitiesContainer}>
              {AMENITIES.map(amenity => (
                <Chip
                  key={amenity}
                  selected={localFilters.amenities.includes(amenity)}
                  onPress={() => handleAmenityToggle(amenity)}
                  style={styles.amenityChip}
                  mode="outlined"
                >
                  {amenity}
                </Chip>
              ))}
            </View>
          </List.Section>

          <Divider style={styles.divider} />

          {/* Search Radius */}
          <List.Section>
            <List.Subheader>Search Radius: {localFilters.radius} km</List.Subheader>
            <Slider
              value={localFilters.radius}
              onValueChange={value =>
                setLocalFilters(prev => ({ ...prev, radius: value }))
              }
              min={1}
              max={20}
              step={1}
              style={styles.slider}
            />
          </List.Section>
        </ScrollView>

        <View style={styles.buttonContainer}>
          <Button
            mode="outlined"
            onPress={handleReset}
            style={[styles.button, styles.resetButton]}
          >
            Reset All
          </Button>
          <Button
            mode="contained"
            onPress={handleApply}
            style={styles.button}
          >
            Apply Filters
          </Button>
        </View>
      </Modal>
    </Portal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 8,
    maxHeight: '80%',
  },
  scrollView: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  priceContainer: {
    paddingHorizontal: 8,
  },
  priceLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  slider: {
    width: '100%',
  },
  divider: {
    marginVertical: 16,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  chip: {
    marginBottom: 8,
  },
  amenitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  amenityChip: {
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
  },
  resetButton: {
    borderColor: '#F44336',
  },
});

export default FilterModal;