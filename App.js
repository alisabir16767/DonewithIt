import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function App() {
  return (
    <LinearGradient
      colors={["#0f4c75", "#3282b8", "#bbdefb"]}
      style={styles.container}
    >
      <StatusBar style="light" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/3050/3050159.png",
            }}
            style={styles.logo}
          />
          <Text style={styles.appName}>SiwanHealth</Text>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>
            Book Doctor Appointments{"\n"}in Siwan
          </Text>
          <Text style={styles.heroSubtitle}>
            Find the best doctors, book instant appointments, and get proper
            healthcare - all in one place
          </Text>

          <TouchableOpacity style={styles.primaryButton}>
            <Ionicons name="search" size={20} color="#fff" />
            <Text style={styles.primaryButtonText}>Find Doctors Near You</Text>
          </TouchableOpacity>
        </View>

        {/* Features Section */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Why Choose SiwanHealth?</Text>

          <View style={styles.featuresGrid}>
            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons name="calendar" size={24} color="#0f4c75" />
              </View>
              <Text style={styles.featureTitle}>Easy Booking</Text>
              <Text style={styles.featureDesc}>
                Book appointments in just a few taps
              </Text>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons name="time" size={24} color="#0f4c75" />
              </View>
              <Text style={styles.featureTitle}>Real-time Slots</Text>
              <Text style={styles.featureDesc}>
                See available time slots instantly
              </Text>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons name="notifications" size={24} color="#0f4c75" />
              </View>
              <Text style={styles.featureTitle}>Instant Confirmation</Text>
              <Text style={styles.featureDesc}>
                Get SMS/WhatsApp confirmation
              </Text>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons name="star" size={24} color="#0f4c75" />
              </View>
              <Text style={styles.featureTitle}>Trusted Doctors</Text>
              <Text style={styles.featureDesc}>
                Verified doctors and hospitals
              </Text>
            </View>
          </View>
        </View>

        {/* How It Works */}
        <View style={styles.howItWorks}>
          <Text style={styles.sectionTitle}>How It Works</Text>

          <View style={styles.stepsContainer}>
            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={styles.stepTitle}>Search & Select</Text>
              <Text style={styles.stepDesc}>
                Find hospital or doctor by specialty
              </Text>
            </View>

            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={styles.stepTitle}>Choose Time</Text>
              <Text style={styles.stepDesc}>Pick available OPD slot</Text>
            </View>

            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={styles.stepTitle}>Confirm Booking</Text>
              <Text style={styles.stepDesc}>Get instant confirmation</Text>
            </View>
          </View>
        </View>

        {/* CTA Section */}
        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Ready to Book Your Appointment?</Text>
          <Text style={styles.ctaSubtitle}>
            Join thousands of patients in Siwan who trust us for their
            healthcare needs
          </Text>

          <View style={styles.buttonGroup}>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Hospital Login</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Book Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 50,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 40,
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
  appName: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "700",
  },
  heroSection: {
    alignItems: "center",
    marginBottom: 50,
  },
  heroTitle: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 15,
    lineHeight: 38,
  },
  heroSubtitle: {
    fontSize: 16,
    color: "#e3f2fd",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
  },
  primaryButton: {
    backgroundColor: "#1e88e5",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
    marginLeft: 8,
  },
  featuresSection: {
    marginBottom: 50,
  },
  sectionTitle: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 30,
  },
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  featureCard: {
    width: "48%",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: "center",
  },
  featureIcon: {
    width: 50,
    height: 50,
    backgroundColor: "#e3f2fd",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f4c75",
    textAlign: "center",
    marginBottom: 5,
  },
  featureDesc: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    lineHeight: 16,
  },
  howItWorks: {
    marginBottom: 50,
  },
  stepsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  step: {
    alignItems: "center",
    flex: 1,
    paddingHorizontal: 5,
  },
  stepNumber: {
    width: 40,
    height: 40,
    backgroundColor: "#1e88e5",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  stepNumberText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  stepTitle: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 5,
  },
  stepDesc: {
    fontSize: 12,
    color: "#e3f2fd",
    textAlign: "center",
    lineHeight: 16,
  },
  ctaSection: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  ctaTitle: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 10,
  },
  ctaSubtitle: {
    fontSize: 14,
    color: "#e3f2fd",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 20,
  },
  buttonGroup: {
    flexDirection: "row",
    justifyContent: "center",
  },
  secondaryButton: {
    backgroundColor: "transparent",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#fff",
    marginRight: 15,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});
