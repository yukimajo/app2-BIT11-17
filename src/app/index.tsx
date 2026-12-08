import { FlatList, StyleSheet, Text, View } from "react-native";

import products from '@/data/products.json';

import ProductCard from '@/component/productCard';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={{
        fontWeight: 900,
        fontSize: 40,
        fontStyle: "italic",
        backgroundColor: "red",
        width: "90%"
        //  alignItems:"flex-start",
        //  justifyContent:"flex-start"
      }}>รายการสินค้า</Text>

      <FlatList
        data={products}

        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (
          <ProductCard
            id={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
            type={item.type}
            qty={item.qty}
          />
        )}
        style={{ width: "90%" }}
      />

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    // flexDirection:"row"
  },
});
