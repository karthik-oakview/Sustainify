import { StyleSheet, Image, View, Dimensions } from 'react-native'
import { useTips } from '../../../hooks/useTips'
import { useGoals } from '../../../hooks/useGoals'
import ThemedText from "../../../components/ThemedText"
import ThemedView from "../../../components/ThemedView"
import ThemedButton from "../../../components/ThemedButton"
import { useRouter } from 'expo-router'
import { Ionicons, MaterialIcons } from '@expo/vector-icons'

const { width, height } = Dimensions.get("window");
const cardSize = width * 0.33; // smaller so 2x2 fits without scrolling

const Dashboard = () => {
  const { Goals } = useGoals()
  const { Tips, fetchTip } = useTips()
  const router = useRouter()

  const gotochat = () => router.navigate('/chat')
  const gotogoals = () => router.navigate('/goals')
  const gotoscanner = () => router.navigate('/CO2Scanner')

  const completed = Goals.filter((g) => g.status === "Completed").length;
  const inProgress = Goals.filter((g) => g.status === "InProgress").length;
  const started = Goals.filter((g) => g.status === "Started").length;    
  const skipped = Goals.filter((g) => g.status === "Skipped").length;  
  const totalgoals = Goals.length; 

  if (!Tips) return <ThemedText style={styles.error}>No tip found for today.</ThemedText>;

  return (
    <ThemedView style={styles.container}>

      {/* Tip of the day */}
      <View style={styles.tipBox}>
        {Tips.image_url && (
          <Image source={{ uri: Tips.image_url }} style={styles.image} resizeMode="cover" />
        )}
        <ThemedText style={styles.heading1}>Tip for the Day!</ThemedText>
        <ThemedText style={styles.title}>{Tips.title}</ThemedText>
        <ThemedText style={styles.description}>{Tips.description}</ThemedText>
        <ThemedButton style={styles.button} onPress={fetchTip}>
          <ThemedText style={styles.buttonText}>Another Tip</ThemedText>
        </ThemedButton>
      </View>

      {/* Grid of Features */}
      <View style={styles.grid}>
        <ThemedButton style={styles.card} onPress={gotochat}>
          <Ionicons name="chatbubble-ellipses" size={34} color="#0d701c" />
          <ThemedText style={styles.cardText}>EcoBuddy</ThemedText>
        </ThemedButton>

        <ThemedButton style={styles.card} onPress={gotoscanner}>
          <MaterialIcons name="qr-code-scanner" size={34} color="#0d701c" />
          <ThemedText style={styles.cardText}>EcoScan</ThemedText>
        </ThemedButton>

        <ThemedButton style={styles.card} onPress={gotogoals}>
          <Ionicons name="trophy" size={34} color="#0d701c" />
          <ThemedText style={styles.cardText}>Goals</ThemedText>
        </ThemedButton>

        <ThemedButton style={styles.card} onPress={() => console.log("More")}>
          <Ionicons name="apps" size={34} color="#0d701c" />
          <ThemedText style={styles.cardText}>More</ThemedText>
        </ThemedButton>
      </View>

      {/* Goals summary */}
      <View style={styles.summaryBox}>
        <ThemedText style={styles.heading1}>You have {totalgoals} Goals!</ThemedText>
        <ThemedText style={styles.summary}>{started} Started ✅</ThemedText>
        <ThemedText style={styles.summary}>{inProgress} In Progress 🔄</ThemedText>
        <ThemedText style={styles.summary}>{completed} Completed 🏁</ThemedText>
        <ThemedText style={styles.summary}>{skipped} Skipped ⏭</ThemedText>
      </View>

    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 14,
    justifyContent: "space-between", // distribute vertically
  },
  tipBox: {
    alignItems: "center",
    padding: 10,
    borderRadius: 12,
    backgroundColor: "#fff",
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  image: { width: "100%", height: 100, borderRadius: 8, marginBottom: 8 },
  heading1: { fontSize: 24, fontWeight: "bold", color:'#257025da', marginBottom: 6 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 4, color:'#257025da' },
  description: { fontSize: 17, marginBottom: 6, color:'#257025da', textAlign: "center" },
  button: { backgroundColor: "#4CAF50", paddingVertical: 6, paddingHorizontal: 14, borderRadius: 6 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
  },
  card: {
    width: cardSize,
    height: cardSize,
    backgroundColor: "#e8f0e8",
    marginBottom: 12,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 16,
  },
  cardText: { color: "#0d701c", fontSize: 18, fontWeight: "600", marginTop: 4 },

  summaryBox: {
    padding: 1,
    borderWidth: 1,
    borderColor: "#c5e8c6",
    borderRadius: 9,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  summary: { fontSize: 15, marginVertical: 1, color: "#257025da" },
  error: { fontSize: 16, color: "red", textAlign: "center", marginTop: 20 },
})

export default Dashboard
