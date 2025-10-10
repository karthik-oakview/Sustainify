// CO2Scanner.jsx
import React, { useState } from "react";
import { StyleSheet, Text, View, Button, ActivityIndicator, ScrollView } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

// Screen to scan bar code and show CO2 emission and alternate


const lowCO2Alternatives = {
  // Beverages
  "coca-cola": [
    { name: "Sparkling Water", co2: 0.05, grade: "A" },
    { name: "Iced Tea", co2: 0.12, grade: "B" },
    { name: "Fruit Juice", co2: 0.15, grade: "B" },
  ],
  "pepsi": [
    { name: "Sparkling Water", co2: 0.05, grade: "A" },
    { name: "Iced Tea", co2: 0.12, grade: "B" },
  ],
  "milk": [
    { name: "Oat Milk", co2: 0.07, grade: "A" },
    { name: "Soy Milk", co2: 0.10, grade: "B" },
    { name: "Almond Milk", co2: 0.08, grade: "A" },
    { name: "Rice Milk", co2: 0.09, grade: "A" },
  ],
  "coffee": [
    { name: "Black Coffee", co2: 0.05, grade: "A" },
    { name: "Instant Coffee (Plant-based Milk)", co2: 0.08, grade: "A" },
  ],
  "tea": [
    { name: "Herbal Tea", co2: 0.04, grade: "A" },
    { name: "Green Tea", co2: 0.04, grade: "A" },
  ],

  // Grains & Bread
  "bread": [
    { name: "Whole Wheat Bread", co2: 0.10, grade: "A" },
    { name: "Rye Bread", co2: 0.12, grade: "B" },
    { name: "Sourdough", co2: 0.11, grade: "A" },
  ],
  "pasta": [
    { name: "Whole Wheat Pasta", co2: 0.10, grade: "A" },
    { name: "Lentil Pasta", co2: 0.08, grade: "A" },
  ],
  "rice": [
    { name: "Brown Rice", co2: 0.09, grade: "A" },
    { name: "Quinoa", co2: 0.08, grade: "A" },
    { name: "Wild Rice", co2: 0.07, grade: "A" },
  ],
  "cereal": [
    { name: "Oatmeal", co2: 0.06, grade: "A" },
    { name: "Whole Grain Cereal", co2: 0.07, grade: "A" },
  ],

  // Snacks & Sweets
  "chocolate": [
    { name: "Dark Chocolate Vegan", co2: 0.15, grade: "A" },
    { name: "Carob Snacks", co2: 0.10, grade: "A" },
  ],
  "cookies": [
    { name: "Oat Cookies", co2: 0.09, grade: "A" },
    { name: "Rice Cakes", co2: 0.07, grade: "A" },
  ],
  "chips": [
    { name: "Popcorn", co2: 0.05, grade: "A" },
    { name: "Baked Veggie Chips", co2: 0.06, grade: "A" },
  ],

  // Hummus & Dips
  "hummus": [
    { name: "Classic Chickpea Hummus", co2: 0.06, grade: "A" },
    { name: "Red Pepper Hummus", co2: 0.06, grade: "A" },
    { name: "Edamame Hummus", co2: 0.05, grade: "A" },
  ],
  "guacamole": [
    { name: "Classic Guacamole", co2: 0.07, grade: "A" },
    { name: "Avocado Salsa", co2: 0.06, grade: "A" },
  ],

  // Sauces & Condiments
  "mayonnaise": [
    { name: "Vegan Mayonnaise", co2: 0.07, grade: "A" },
    { name: "Avocado Spread", co2: 0.05, grade: "A" },
  ],
  "ketchup": [
    { name: "Organic Tomato Ketchup", co2: 0.06, grade: "A" },
    { name: "Homemade Tomato Sauce", co2: 0.05, grade: "A" },
  ],
  "mustard": [
    { name: "Dijon Mustard", co2: 0.04, grade: "A" },
    { name: "Organic Yellow Mustard", co2: 0.04, grade: "A" },
  ],
  "soy sauce": [
    { name: "Low-Sodium Soy Sauce", co2: 0.05, grade: "A" },
    { name: "Tamari", co2: 0.05, grade: "A" },
  ],
  "pesto": [
    { name: "Vegan Pesto", co2: 0.08, grade: "A" },
    { name: "Basil Spread", co2: 0.07, grade: "A" },
  ],

  // Meat Alternatives
  "beef": [
    { name: "Lentils", co2: 0.05, grade: "A" },
    { name: "Tofu", co2: 0.06, grade: "A" },
    { name: "Chickpeas", co2: 0.05, grade: "A" },
  ],
  "chicken": [
    { name: "Tofu", co2: 0.06, grade: "A" },
    { name: "Tempeh", co2: 0.07, grade: "A" },
    { name: "Lentils", co2: 0.05, grade: "A" },
  ],
  "pork": [
    { name: "Seitan", co2: 0.08, grade: "A" },
    { name: "Tempeh", co2: 0.07, grade: "A" },
  ],
  "fish": [
    { name: "Chickpea Patties", co2: 0.05, grade: "A" },
    { name: "Tofu Fish Style", co2: 0.06, grade: "A" },
  ],

  // Dairy alternatives
  "cheese": [
    { name: "Vegan Cheese", co2: 0.09, grade: "A" },
    { name: "Low-Fat Cheese", co2: 0.12, grade: "B" },
  ],
  "yogurt": [
    { name: "Soy Yogurt", co2: 0.07, grade: "A" },
    { name: "Oat Yogurt", co2: 0.08, grade: "A" },
    { name: "Coconut Yogurt", co2: 0.09, grade: "B" },
  ],

  // Eggs
  "egg": [
    { name: "Chickpea Flour Scramble", co2: 0.06, grade: "A" },
    { name: "Tofu Scramble", co2: 0.06, grade: "A" },
  ],

  // Snacks & protein bars
  "peanut butter": [
    { name: "Almond Butter", co2: 0.08, grade: "A" },
    { name: "Cashew Butter", co2: 0.09, grade: "A" },
  ],
  "protein bar": [
    { name: "Oat & Nut Bar", co2: 0.07, grade: "A" },
    { name: "Date & Almond Bar", co2: 0.06, grade: "A" },
  ],

  // Misc
  "oil": [
    { name: "Olive Oil", co2: 0.06, grade: "A" },
    { name: "Rapeseed Oil", co2: 0.05, grade: "A" },
    { name: "Sunflower Oil", co2: 0.05, grade: "A" },
  ],
};

export default function CO2Scanner() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedData, setScannedData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [productInfo, setProductInfo] = useState(null);
  const [recommendations, setRecommendations] = useState([]);

  if (!permission) {
    return <View><Text>Requesting permissions...</Text></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={{ textAlign: "center" }}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="Grant permission" />
      </View>
    );
  }

  const handleBarcodeScanned = async ({ data }) => {
    setScannedData(data);
    setLoading(true);
    setProductInfo(null);
    setRecommendations([]);

    try {
      const response = await fetch(`https://world.openfoodfacts.org/api/v2/product/${data}.json`);
      const result = await response.json();

      let productName = "Unknown product";
      let co2 = "N/A";
      let grade = "N/A";

      if (result?.product) {
        productName = result.product.product_name || productName;
        co2 = result.product.ecoscore_data?.agribalyse?.co2_total ?? "N/A";
        grade = result.product.ecoscore_grade ?? "N/A";
      }

      setProductInfo({ name: productName, co2, grade });

      // 🔹 Substring match for alternatives
      const lowerName = productName.toLowerCase();
      const foundKey = Object.keys(lowCO2Alternatives).find(key => lowerName.includes(key));

      if (foundKey) {
        setRecommendations(lowCO2Alternatives[foundKey]);
      } else {
        setRecommendations([]);
      }

    } catch (error) {
      console.error(error);
      setProductInfo({ name: "Error fetching product", co2: "N/A", grade: "N/A" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={scannedData ? undefined : handleBarcodeScanned}
      />

      {(scannedData || loading || productInfo) && (
        <ScrollView style={styles.resultBox}>
          {loading && <ActivityIndicator size="large" color="#fff" />}

          {productInfo && (
            <>
              <Text style={styles.title}>{productInfo.name}</Text>
              <Text style={styles.text}>CO₂: {productInfo.co2} kg / 100g</Text>
              <Text style={styles.text}>Eco-Score: {productInfo.grade}</Text>
            </>
          )}

          {recommendations.length > 0 && (
            <>
              <Text style={[styles.text, { marginTop: 10, fontWeight: "bold" }]}>
                Better Choices:
              </Text>
              {recommendations.map((rec, i) => (
                <Text key={i} style={styles.text}>
                  {i + 1}. {rec.name} — {rec.co2} kg CO₂ eq ({rec.grade})
                </Text>
              ))}
            </>
          )}

          <Button
            title="Scan Another"
            onPress={() => {
              setScannedData(null);
              setProductInfo(null);
              setRecommendations([]);
            }}
          />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  camera: { flex: 1 },
  resultBox: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: "50%",
    backgroundColor: "rgba(0,0,0,0.8)",
    padding: 15,
  },
  text: { color: "#fff", fontSize: 16, marginBottom: 5 },
  title: { color: "#fff", fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
