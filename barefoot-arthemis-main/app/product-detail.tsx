import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';

export default function ProductDetailScreen() {
  const params = useLocalSearchParams();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);

  const product = {
    id: params.id,
    name: params.name,
    description: params.description,
    price: parseFloat(params.price as string),
    category: params.category,
    emoji: params.emoji,
    stock: params.stock ? parseInt(params.stock as string) : 999,
  };

  const inWishlist = isInWishlist(product.id as string);
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  const handleAddToCart = () => {
    if (isOutOfStock) {
      Toast.show({
        type: 'error',
        text1: 'Out of Stock',
        text2: `${product.name} is currently unavailable`,
        position: 'top',
      });
      return;
    }

    if (quantity > product.stock) {
      Toast.show({
        type: 'error',
        text1: 'Insufficient Stock',
        text2: `Only ${product.stock} items available`,
        position: 'top',
      });
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    
    Toast.show({
      type: 'success',
      text1: 'Added to Cart! 🎉',
      text2: `${quantity} x ${product.name} added`,
      position: 'top',
    });
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id as string);
      Toast.show({
        type: 'info',
        text1: 'Removed from Wishlist',
        text2: `${product.name} removed from your wishlist`,
        position: 'top',
      });
    } else {
      addToWishlist(product);
      Toast.show({
        type: 'success',
        text1: 'Added to Wishlist ❤️',
        text2: `${product.name} added to your wishlist`,
        position: 'top',
      });
    }
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Details</Text>
        <TouchableOpacity onPress={handleWishlistToggle} style={styles.wishlistButton}>
          <Text style={styles.wishlistIcon}>{inWishlist ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Text style={styles.productEmoji}>{product.emoji || '🐾'}</Text>
          {isOutOfStock && (
            <View style={styles.outOfStockBadge}>
              <Text style={styles.badgeText}>Out of Stock</Text>
            </View>
          )}
          {isLowStock && !isOutOfStock && (
            <View style={styles.lowStockBadge}>
              <Text style={styles.badgeText}>Only {product.stock} left!</Text>
            </View>
          )}
        </View>

        {/* Product Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.categoryTag}>{product.category}</Text>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productPrice}>₱{product.price.toFixed(2)}</Text>
          
          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Stock Information</Text>
          <View style={styles.stockInfo}>
            <Text style={styles.stockLabel}>Availability:</Text>
            <Text style={[
              styles.stockStatus,
              { color: isOutOfStock ? '#FF6B6B' : isLowStock ? '#FFA500' : '#4CAF50' }
            ]}>
              {isOutOfStock ? 'Out of Stock' : isLowStock ? `Low Stock (${product.stock} left)` : 'In Stock'}
            </Text>
          </View>

          {!isOutOfStock && (
            <>
              <View style={styles.divider} />

              <Text style={styles.sectionTitle}>Quantity</Text>
              <View style={styles.quantityContainer}>
                <TouchableOpacity 
                  style={[styles.quantityButton, quantity <= 1 && styles.quantityButtonDisabled]}
                  onPress={decrementQuantity}
                  disabled={quantity <= 1}
                >
                  <Text style={styles.quantityButtonText}>−</Text>
                </TouchableOpacity>
                <View style={styles.quantityDisplay}>
                  <Text style={styles.quantityText}>{quantity}</Text>
                </View>
                <TouchableOpacity 
                  style={[styles.quantityButton, quantity >= product.stock && styles.quantityButtonDisabled]}
                  onPress={incrementQuantity}
                  disabled={quantity >= product.stock}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[styles.addToCartButton, isOutOfStock && styles.addToCartButtonDisabled]}
          onPress={handleAddToCart}
          disabled={isOutOfStock}
        >
          <Text style={styles.addToCartText}>
            {isOutOfStock ? 'Out of Stock' : `Add to Cart - ₱${(product.price * quantity).toFixed(2)}`}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#333',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  wishlistButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wishlistIcon: {
    fontSize: 28,
  },
  content: {
    flex: 1,
  },
  imageContainer: {
    backgroundColor: 'white',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  productEmoji: {
    fontSize: 120,
  },
  outOfStockBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  lowStockBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#FFA500',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },
  infoContainer: {
    backgroundColor: 'white',
    marginTop: 10,
    padding: 20,
  },
  categoryTag: {
    fontSize: 13,
    color: '#FF8C42',
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  productName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  productPrice: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FF8C42',
    marginBottom: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#666',
    lineHeight: 24,
  },
  stockInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stockLabel: {
    fontSize: 15,
    color: '#666',
    marginRight: 10,
  },
  stockStatus: {
    fontSize: 15,
    fontWeight: '600',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  quantityButton: {
    width: 45,
    height: 45,
    backgroundColor: '#FF8C42',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonDisabled: {
    backgroundColor: '#E0E0E0',
  },
  quantityButtonText: {
    fontSize: 24,
    color: 'white',
    fontWeight: '700',
  },
  quantityDisplay: {
    minWidth: 50,
    height: 45,
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  bottomBar: {
    backgroundColor: 'white',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  addToCartButton: {
    backgroundColor: '#FF8C42',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  addToCartButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  addToCartText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});
