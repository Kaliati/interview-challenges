import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('blue');
  const [isFavorite, setIsFavorite] = useState(false);
  
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  const colors = [
    { name: 'blue', color: '#4A90E2' },
    { name: 'white', color: '#FFFFFF' },
    { name: 'black', color: '#000000' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Custom Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity 
            style={styles.headerButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <View style={styles.backButtonContainer}>
              <Text style={styles.backButton}>←</Text>
            </View>
          </TouchableOpacity>
          
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>Product Details</Text>
            <View style={styles.titleUnderline} />
          </View>
          
          <TouchableOpacity 
            style={styles.headerButton}
            onPress={() => setIsFavorite(!isFavorite)}
            activeOpacity={0.7}
          >
            <View style={styles.favoriteButtonContainer}>
              <Text style={[
                styles.favoriteButton, 
                isFavorite && styles.favoriteActive
              ]}>
                {isFavorite ? '♥' : '♡'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        
        {/* Header shadow/border */}
        <View style={styles.headerShadow} />
      </View>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        {/* Product Image Section */}
        <View style={styles.imageContainer}>
          <View style={styles.imageWrapper}>
            <Image source={product.image} style={styles.productImage} />
            <View style={styles.imageIndicator}>
              <Text style={styles.indicatorText}>1 / 3</Text>
            </View>
          </View>
        </View>

        {/* Product Information */}
        <View style={styles.productInfo}>
          <View style={styles.titleRow}>
            <Text style={styles.productTitle}>{product.name}</Text>
            <View style={styles.ratingContainer}>
              <Text style={styles.rating}>★★★★☆</Text>
              <Text style={styles.ratingText}>(4.5)</Text>
            </View>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.currentPrice}>${product.price}</Text>
            {product.originalPrice && (
              <>
                <Text style={styles.originalPrice}>${product.originalPrice}</Text>
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>
                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </Text>
                </View>
              </>
            )}
          </View>

          <Text style={styles.description}>
            Elevate your casual wardrobe with our Loose Fit Printed T-shirt. 
            Crafted from premium cotton for maximum comfort, this relaxed-fit 
            tee features intricate designs that blend style with versatility.
          </Text>

          {/* Fabric Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Material & Care</Text>
            <View style={styles.fabricInfo}>
              <Text style={styles.fabricText}>• 100% Premium Cotton</Text>
              <Text style={styles.fabricText}>• Machine wash cold</Text>
              <Text style={styles.fabricText}>• Tumble dry low</Text>
            </View>
          </View>

          {/* Size Selection */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Size</Text>
              <TouchableOpacity>
                <Text style={styles.sizeGuide}>Size Guide</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.sizeContainer}>
              {sizes.map((size) => (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.sizeButton,
                    selectedSize === size && styles.selectedSize,
                  ]}
                  onPress={() => setSelectedSize(size)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.sizeText,
                      selectedSize === size && styles.selectedSizeText,
                    ]}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Color Selection */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Color</Text>
              <Text style={styles.selectedColorName}>
                {selectedColor.charAt(0).toUpperCase() + selectedColor.slice(1)}
              </Text>
            </View>
            <View style={styles.colorContainer}>
              {colors.map((color) => (
                <TouchableOpacity
                  key={color.name}
                  style={[
                    styles.colorButton,
                    { backgroundColor: color.color },
                    selectedColor === color.name && styles.selectedColor,
                    color.name === 'white' && styles.whiteColor,
                  ]}
                  onPress={() => setSelectedColor(color.name)}
                  activeOpacity={0.8}
                />
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Enhanced Bottom Actions */}
      <View style={styles.bottomContainer}>
        <View style={styles.bottomActions}>
          <TouchableOpacity 
            style={styles.addToCartButton}
            activeOpacity={0.8}
          >
            <Text style={styles.addToCartText}>ADD TO CART</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.buyNowButton}
            activeOpacity={0.8}
          >
            <Text style={styles.buyNowText}>BUY NOW</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // SafeArea Customization
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  
  // Enhanced Header Styles
  header: {
    backgroundColor: '#ffffff',
    elevation: 4, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    zIndex: 10,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    minHeight: 60,
  },
  headerButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  backButton: {
    fontSize: 20,
    color: '#212529',
    fontWeight: '600',
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212529',
    letterSpacing: 0.5,
  },
  titleUnderline: {
    width: 30,
    height: 2,
    backgroundColor: '#007AFF',
    marginTop: 4,
    borderRadius: 1,
  },
  favoriteButtonContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  favoriteButton: {
    fontSize: 18,
    color: '#6c757d',
  },
  favoriteActive: {
    color: '#e74c3c',
  },
  headerShadow: {
    height: 1,
    backgroundColor: '#e9ecef',
  },
  
  // Content Styles
  content: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  imageContainer: {
    backgroundColor: '#f8f9fa',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  imageWrapper: {
    position: 'relative',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  productImage: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
  },
  imageIndicator: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  indicatorText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  
  // Product Info Styles
  productInfo: {
    padding: 24,
  },
  titleRow: {
    marginBottom: 12,
  },
  productTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#212529',
    lineHeight: 30,
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 16,
    color: '#ffc107',
    marginRight: 8,
  },
  ratingText: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  currentPrice: {
    fontSize: 28,
    fontWeight: '800',
    color: '#212529',
    marginRight: 16,
  },
  originalPrice: {
    fontSize: 20,
    color: '#6c757d',
    textDecorationLine: 'line-through',
    marginRight: 12,
  },
  discountBadge: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  discountText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#495057',
    marginBottom: 32,
  },
  
  // Section Styles
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212529',
  },
  sizeGuide: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  selectedColorName: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  fabricInfo: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  fabricText: {
    fontSize: 14,
    color: '#495057',
    marginBottom: 4,
    lineHeight: 20,
  },
  
  // Size Selection Styles
  sizeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  sizeButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: '#dee2e6',
    borderRadius: 12,
    minWidth: 48,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  selectedSize: {
    backgroundColor: '#212529',
    borderColor: '#212529',
  },
  sizeText: {
    fontSize: 16,
    color: '#495057',
    fontWeight: '600',
  },
  selectedSizeText: {
    color: '#ffffff',
  },
  
  // Color Selection Styles
  colorContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  colorButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: 'transparent',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  selectedColor: {
    borderColor: '#212529',
  },
  whiteColor: {
    borderColor: '#dee2e6',
  },
  
  // Bottom Actions Styles
  bottomContainer: {
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bottomActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 16,
  },
  addToCartButton: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#212529',
  },
  addToCartText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212529',
    letterSpacing: 0.5,
  },
  buyNowButton: {
    flex: 1,
    backgroundColor: '#212529',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buyNowText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
});