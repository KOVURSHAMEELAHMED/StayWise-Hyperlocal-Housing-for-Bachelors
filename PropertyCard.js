import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Title, Paragraph, Avatar, Chip, useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const PropertyCard = ({ property, onPress }) => {
  const theme = useTheme();

  const renderAmenities = () => {
    const limitedAmenities = property.amenities.slice(0, 3);
    return (
      <View style={styles.amenitiesContainer}>
        {limitedAmenities.map((amenity, index) => (
          <Chip key={index} style={styles.amenityChip} textStyle={styles.amenityText}>
            {amenity}
          </Chip>
        ))}
        {property.amenities.length > 3 && (
          <Chip style={styles.moreChip} textStyle={styles.amenityText}>
            +{property.amenities.length - 3} more
          </Chip>
        )}
      </View>
    );
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <Card style={styles.card} elevation={3}>
        <Card.Cover source={{ uri: property.images?.[0] }} style={styles.cover} />
        <Card.Content style={styles.content}>
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <Title style={styles.title} numberOfLines={1}>
                {property.title}
              </Title>
              <Paragraph style={styles.address} numberOfLines={1}>
                {property.address}
              </Paragraph>
            </View>
            <Avatar.Text
              size={50}
              label={`₹${property.price.toString().slice(0, 3)}`}
              style={styles.priceAvatar}
              labelStyle={styles.priceLabel}
            />
          </View>

          <View style={styles.details}>
            <View style={styles.detailItem}>
              <Icon name="bed" size={16} color="#666" />
              <Paragraph style={styles.detailText}>
                {property.bedrooms} Beds
              </Paragraph>
            </View>
            <View style={styles.detailItem}>
              <Icon name="toilet" size={16} color="#666" />
              <Paragraph style={styles.detailText}>
                {property.bathrooms} Baths
              </Paragraph>
            </View>
            <View style={styles.detailItem}>
              <Icon name="ruler-square" size={16} color="#666" />
              <Paragraph style={styles.detailText}>
                {property.area} sqft
              </Paragraph>
            </View>
            <View style={styles.detailItem}>
              <Icon name="gender-male-female" size={16} color="#666" />
              <Paragraph style={styles.detailText}>
                {property.gender}
              </Paragraph>
            </View>
          </View>

          {renderAmenities()}

          <View style={styles.footer}>
            <Chip
              icon="star"
              style={styles.ratingChip}
              textStyle={styles.ratingText}
            >
              {property.rating || 'New'}
            </Chip>
            <Chip
              mode="outlined"
              style={[
                styles.statusChip,
                { borderColor: property.status === 'available' ? '#4CAF50' : '#F44336' }
              ]}
              textStyle={[
                styles.statusText,
                { color: property.status === 'available' ? '#4CAF50' : '#F44336' }
              ]}
            >
              {property.status === 'available' ? 'Available' : 'Booked'}
            </Chip>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cover: {
    height: 180,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  content: {
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  address: {
    fontSize: 14,
    color: '#666',
  },
  priceAvatar: {
    backgroundColor: '#6200ee',
  },
  priceLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  amenitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
    gap: 4,
  },
  amenityChip: {
    backgroundColor: '#F3E5F5',
    height: 28,
  },
  moreChip: {
    backgroundColor: '#E8EAF6',
    height: 28,
  },
  amenityText: {
    fontSize: 11,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingChip: {
    backgroundColor: '#FFF8E1',
  },
  ratingText: {
    fontSize: 12,
    color: '#FF9800',
    fontWeight: 'bold',
  },
  statusChip: {
    height: 32,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default PropertyCard;