import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  Alert,
} from 'react-native';
import MapView, { Marker, Circle, PROVIDER_GOOGLE } from 'react-native-maps';
import {
  Searchbar,
  FAB,
  Chip,
  Card,
  Avatar,
  Title,
  Paragraph,
  Badge,
  Portal,
  Modal,
} from 'react-native-paper';
import Geolocation from '@react-native-community/geolocation';
import { firestore } from '../services/firebase';
import FilterModal from '../components/FilterModal';
import MapMarker from '../components/MapMarker';

const { width, height } = Dimensions.get('window');

const MapScreen = ({ navigation }) => {
  const [region, setRegion] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 50000,
    amenities: [],
    propertyType: 'all',
    gender: 'all',
    radius: 5, // in kilometers
  });

  const mapRef = useRef(null);

  useEffect(() => {
    getCurrentLocation();
    fetchProperties();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, properties]);

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ latitude, longitude });
        setRegion({
          latitude,
          longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
      },
      error => Alert.alert('Error', 'Could not get your location'),
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };

  const fetchProperties = async () => {
    try {
      const snapshot = await firestore()
        .collection('properties')
        .where('status', '==', 'available')
        .limit(50)
        .get();

      const propertiesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProperties(propertiesData);
      setFilteredProperties(propertiesData);
    } catch (error) {
      Alert.alert('Error', 'Failed to load properties');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...properties];

    // Price filter
    filtered = filtered.filter(
      property =>
        property.price >= filters.minPrice &&
        property.price <= filters.maxPrice
    );

    // Property type filter
    if (filters.propertyType !== 'all') {
      filtered = filtered.filter(
        property => property.type === filters.propertyType
      );
    }

    // Gender filter
    if (filters.gender !== 'all') {
      filtered = filtered.filter(
        property => property.gender === filters.gender
      );
    }

    // Amenities filter
    if (filters.amenities.length > 0) {
      filtered = filtered.filter(property =>
        filters.amenities.every(amenity =>
          property.amenities.includes(amenity)
        )
      );
    }

    // Radius filter (if user location available)
    if (userLocation && filters.radius) {
      filtered = filtered.filter(property => {
        const distance = calculateDistance(
          userLocation.latitude,
          userLocation.longitude,
          property.location.latitude,
          property.location.longitude
        );
        return distance <= filters.radius;
      });
    }

    setFilteredProperties(filtered);
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const handleSearch = async () => {
    if (searchQuery.trim()) {
      // Implement geocoding here using Google Maps Geocoding API
      Alert.alert('Search', `Searching for: ${searchQuery}`);
    }
  };

  const handlePropertyPress = property => {
    setSelectedProperty(property);
    navigation.navigate('ListingDetail', { property });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search area, landmark, or PG name..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
          onSubmitEditing={handleSearch}
        />
        <Chip
          icon="filter-variant"
          onPress={() => setShowFilters(true)}
          style={styles.filterChip}
        >
          Filters
        </Chip>
      </View>

      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        region={region}
        showsUserLocation
        showsMyLocationButton
        showsCompass
        showsBuildings
        onRegionChangeComplete={setRegion}
      >
        {userLocation && filters.radius > 0 && (
          <Circle
            center={userLocation}
            radius={filters.radius * 1000} // Convert km to meters
            fillColor="rgba(98, 0, 238, 0.1)"
            strokeColor="rgba(98, 0, 238, 0.3)"
            strokeWidth={2}
          />
        )}

        {filteredProperties.map(property => (
          <MapMarker
            key={property.id}
            property={property}
            onPress={() => handlePropertyPress(property)}
          />
        ))}
      </MapView>

      <Portal>
        <Modal
          visible={selectedProperty !== null}
          onDismiss={() => setSelectedProperty(null)}
          contentContainerStyle={styles.propertyModal}
        >
          {selectedProperty && (
            <Card onPress={() => handlePropertyPress(selectedProperty)}>
              <Card.Content>
                <Title>{selectedProperty.title}</Title>
                <Paragraph>
                  {selectedProperty.address}
                </Paragraph>
                <View style={styles.propertyDetails}>
                  <Badge style={styles.priceBadge}>
                    ₹{selectedProperty.price}/month
                  </Badge>
                  <Badge style={styles.typeBadge}>
                    {selectedProperty.type}
                  </Badge>
                </View>
              </Card.Content>
            </Card>
          )}
        </Modal>
      </Portal>

      <FAB
        style={styles.locationFAB}
        icon="crosshairs-gps"
        onPress={getCurrentLocation}
      />

      <FAB
        style={styles.addFAB}
        icon="plus"
        onPress={() => navigation.navigate('AddListing')}
      />

      <FilterModal
        visible={showFilters}
        onDismiss={() => setShowFilters(false)}
        filters={filters}
        onApplyFilters={setFilters}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    zIndex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchbar: {
    flex: 1,
    elevation: 4,
  },
  filterChip: {
    marginLeft: 8,
    backgroundColor: '#fff',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  locationFAB: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 80,
  },
  addFAB: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 16,
  },
  propertyModal: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
  propertyDetails: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 8,
  },
  priceBadge: {
    backgroundColor: '#6200ee',
    color: 'white',
  },
  typeBadge: {
    backgroundColor: '#03dac6',
    color: 'black',
  },
});

export default MapScreen;