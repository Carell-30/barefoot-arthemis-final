import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { router } from 'expo-router';
import React from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  emoji?: string;
  stock?: number;
}

export default function WishlistScreen() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (item: Product) => {
    if (item.stock !== undefined && item.stock <= 0) {
      Toast.show({
        type: 'error',
        text1: 'Out of Stock',
        text2: `${item.name} is currently unavailable`,
        position: 'top',
      });
      return;
    }

    addToCart(item);
    Toast.show({
      type: 'success',
      text1: 'Added to Cart! 🎉',
      text2: `${item.name} has been added to your cart`,
      position: 'top',
    });
  };

  const handleRemove = (itemId: string, itemName: string) => {
    removeFromWishlist(itemId);
    Toast.show({
      type: 'info',
      text1: 'Removed',
      text2: `${itemName} removed from wishlist`,
      position: 'top',
    });
  };

  const handleViewProduct = (item: Product) => {
    router.push({
      pathname: '/product-detail',
      params: item as any,
    });
  };

  const renderItem = ({ item }: { item: Product }) => {
    const isOutOfStock = item.stock !== undefined && item.stock <= 0;

    return (
      <TouchableOpacity 
        style={styles.itemCard}
        onPress={() => handleViewProduct(item)}
      >
        <View style={styles.itemImage}>
          <Text style={styles.itemEmoji}>{item.emoji || '🐾'}</Text>
          {isOutOfStock && (
            <View style={styles.outOfStockBadge}>
              <Text style={styles.badgeText}>Out of Stock</Text>
            </View>
          )}
        </View>
        
        <View style={styles.itemInfo}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemDescription} numberOfLines={2}>
            {item.description}
          </Text>
          <Text style={styles.itemPrice}>₱{item.price.toFixed(2)}</Text>
        </View>

        <View style={styles.itemActions}>
          <TouchableOpacity
            style={[styles.cartButton, isOutOfStock && styles.cartButtonDisabled]}
            onPress={() => handleAddToCart(item)}
            disabled={isOutOfStock}
          >
            <Text style={styles.cartButtonText}>🛒</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => handleRemove(item.id, item.name)}
          >
            <Text style={styles.removeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Wishlist</Text>
        <View style={{ width: 40 }} />
      </View>

      {wishlistItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>❤️</Text>
          <Text style={styles.emptyTitle}>Your Wishlist is Empty</Text>
          <Text style={styles.emptyText}>
            Start adding products you love to your wishlist!
          </Text>
          <TouchableOpacity 
            style={styles.shopButton}
            onPress={() => router.replace('/(tabs)')}
          >
            <Text style={styles.shopButtonText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={wishlistItems}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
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
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyEmoji: {
    fontSize: 80,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  shopButton: {
    backgroundColor: '#FF8C42',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  shopButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  listContainer: {
    padding: 15,
  },
  itemCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: 'row',
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  itemImage: {
    width: 80,
    height: 80,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  itemEmoji: {
    fontSize: 40,
  },
  outOfStockBadge: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FF6B6B',
    paddingVertical: 2,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  badgeText: {
    color: 'white',
    fontSize: 8,
    fontWeight: '700',
    textAlign: 'center',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FF8C42',
  },
  itemActions: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  cartButton: {
    width: 44,
    height: 44,
    backgroundColor: '#FF8C42',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  cartButtonText: {
    fontSize: 20,
  },
  removeButton: {
    width: 44,
    height: 44,
    backgroundColor: '#FF6B6B',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    fontSize: 20,
    color: 'white',
    fontWeight: '700',
  },
});
