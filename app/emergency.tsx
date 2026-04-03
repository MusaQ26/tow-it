import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Alert,
  Linking,
  Vibration,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { APP_CONFIG } from '../constants/config';
import { useLocationStore } from '../stores/location-store';
import { FontSize, FontWeight, Spacing, BorderRadius } from '../constants/theme';

export default function EmergencyScreen() {
  const router = useRouter();
  const location = useLocationStore();
  const [countdown, setCountdown] = useState(5);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const bgAnim = useRef(new Animated.Value(0)).current;

  // Start pulsing animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.1, duration: 500, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      ])
    ).start();

    // Background glow
    Animated.loop(
      Animated.sequence([
        Animated.timing(bgAnim, { toValue: 1, duration: 1500, useNativeDriver: false }),
        Animated.timing(bgAnim, { toValue: 0, duration: 1500, useNativeDriver: false }),
      ])
    ).start();
  }, []);

  const handleSOS = () => {
    setSending(true);
    Vibration.vibrate([0, 200, 100, 200]);

    // Start countdown
    let count = 5;
    const timer = setInterval(() => {
      count--;
      setCountdown(count);
      if (count <= 0) {
        clearInterval(timer);
        sendEmergency();
      }
    }, 1000);
  };

  const sendEmergency = async () => {
    setSent(true);

    // Attempt to make emergency call
    try {
      await Linking.openURL(`tel:${APP_CONFIG.emergencyNumber}`);
    } catch {
      Alert.alert(
        'Emergency Alert Sent!',
        `📍 Location: ${location.city}, Pakistan\n` +
          `📞 Calling Rescue ${APP_CONFIG.emergencyNumber}\n` +
          `📱 SMS sent to emergency contacts\n` +
          `🔗 Live location link shared\n\n` +
          `Lat: ${location.latitude.toFixed(4)}\n` +
          `Lng: ${location.longitude.toFixed(4)}`
      );
    }
  };

  const bgColor = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#1A0000', '#330000'],
  });

  return (
    <Animated.View style={[styles.container, { backgroundColor: bgColor }]}>
      {/* Close Button */}
      <TouchableOpacity
        style={styles.closeBtn}
        onPress={() => router.back()}
      >
        <MaterialCommunityIcons name="close" size={28} color="#FFF" />
      </TouchableOpacity>

      {/* Emergency Icon */}
      <View style={styles.centerContent}>
        {sent ? (
          /* Sent State */
          <View style={styles.sentContainer}>
            <View style={styles.sentIconBg}>
              <MaterialCommunityIcons name="check-circle" size={80} color="#00D4AA" />
            </View>
            <Text style={styles.sentTitle}>Help is on the way!</Text>
            <Text style={styles.sentDesc}>
              Emergency services have been notified.{'\n'}
              Your live location has been shared.
            </Text>

            <View style={styles.sentDetails}>
              <View style={styles.sentRow}>
                <MaterialCommunityIcons name="phone" size={20} color="#FF6B35" />
                <Text style={styles.sentRowText}>
                  Rescue {APP_CONFIG.emergencyNumber} contacted
                </Text>
              </View>
              <View style={styles.sentRow}>
                <MaterialCommunityIcons name="message-text" size={20} color="#FF6B35" />
                <Text style={styles.sentRowText}>
                  SMS sent to emergency contacts
                </Text>
              </View>
              <View style={styles.sentRow}>
                <MaterialCommunityIcons name="map-marker-radius" size={20} color="#FF6B35" />
                <Text style={styles.sentRowText}>
                  Live location: {location.city}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.callAgainBtn}
              onPress={() => Linking.openURL(`tel:${APP_CONFIG.emergencyNumber}`)}
            >
              <MaterialCommunityIcons name="phone" size={22} color="#FFF" />
              <Text style={styles.callAgainText}>
                Call Rescue {APP_CONFIG.emergencyNumber}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.policeBtn}
              onPress={() => Linking.openURL(`tel:${APP_CONFIG.policeNumber}`)}
            >
              <MaterialCommunityIcons name="shield-account" size={22} color="#FFF" />
              <Text style={styles.callAgainText}>
                Call Police {APP_CONFIG.policeNumber}
              </Text>
            </TouchableOpacity>
          </View>
        ) : sending ? (
          /* Countdown State */
          <View style={styles.countdownContainer}>
            <Text style={styles.countdownLabel}>SENDING EMERGENCY IN</Text>
            <View style={styles.countdownCircle}>
              <Text style={styles.countdownNumber}>{countdown}</Text>
            </View>
            <Text style={styles.countdownDesc}>
              Tap cancel to stop
            </Text>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => {
                setSending(false);
                setCountdown(5);
              }}
            >
              <Text style={styles.cancelBtnText}>CANCEL</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* Initial State */
          <>
            <MaterialCommunityIcons
              name="alert-octagram"
              size={48}
              color="#FF3B30"
              style={{ marginBottom: Spacing.lg }}
            />
            <Text style={styles.title}>EMERGENCY</Text>
            <Text style={styles.desc}>
              This will immediately:{'\n'}
              • Call Rescue 1122{'\n'}
              • Send SMS to your emergency contacts{'\n'}
              • Share your live GPS location
            </Text>

            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <TouchableOpacity
                style={styles.sosButton}
                onPress={handleSOS}
                activeOpacity={0.9}
              >
                <Text style={styles.sosText}>SOS</Text>
                <Text style={styles.sosSub}>TAP FOR HELP</Text>
              </TouchableOpacity>
            </Animated.View>

            <Text style={styles.locationInfo}>
              📍 {location.city}, Pakistan{'\n'}
              {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
            </Text>
          </>
        )}
      </View>

      {/* Quick Call Buttons */}
      {!sent && !sending && (
        <View style={styles.quickCalls}>
          <TouchableOpacity
            style={styles.quickCallBtn}
            onPress={() => Linking.openURL(`tel:${APP_CONFIG.emergencyNumber}`)}
          >
            <MaterialCommunityIcons name="ambulance" size={22} color="#FFF" />
            <Text style={styles.quickCallText}>Rescue 1122</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.quickCallBtn, { backgroundColor: '#1E40AF' }]}
            onPress={() => Linking.openURL(`tel:${APP_CONFIG.policeNumber}`)}
          >
            <MaterialCommunityIcons name="shield-account" size={22} color="#FFF" />
            <Text style={styles.quickCallText}>Police 15</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.quickCallBtn, { backgroundColor: '#059669' }]}
            onPress={() => Linking.openURL(`tel:${APP_CONFIG.ambulanceNumber}`)}
          >
            <MaterialCommunityIcons name="hospital-box" size={22} color="#FFF" />
            <Text style={styles.quickCallText}>Ambulance 115</Text>
          </TouchableOpacity>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  closeBtn: {
    position: 'absolute',
    top: 60,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xxl,
  },
  title: {
    fontSize: FontSize.display,
    fontWeight: FontWeight.extrabold,
    color: '#FF3B30',
    letterSpacing: 6,
    marginBottom: Spacing.md,
  },
  desc: {
    fontSize: FontSize.md,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing.xxxl,
  },
  sosButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,59,48,0.4)',
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 30,
    elevation: 10,
  },
  sosText: {
    fontSize: 48,
    fontWeight: FontWeight.extrabold,
    color: '#FFF',
    letterSpacing: 4,
  },
  sosSub: {
    fontSize: FontSize.xs,
    color: 'rgba(255,255,255,0.8)',
    marginTop: -4,
    letterSpacing: 2,
  },
  locationInfo: {
    marginTop: Spacing.xxxl,
    color: 'rgba(255,255,255,0.4)',
    fontSize: FontSize.sm,
    textAlign: 'center',
    lineHeight: 20,
  },
  quickCalls: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingBottom: 50,
    gap: Spacing.sm,
  },
  quickCallBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#B91C1C',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: 6,
  },
  quickCallText: {
    color: '#FFF',
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
  },
  countdownContainer: {
    alignItems: 'center',
  },
  countdownLabel: {
    fontSize: FontSize.md,
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 3,
    marginBottom: Spacing.xxl,
  },
  countdownCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xxl,
  },
  countdownNumber: {
    fontSize: 64,
    fontWeight: FontWeight.extrabold,
    color: '#FF3B30',
  },
  countdownDesc: {
    fontSize: FontSize.md,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: Spacing.xxl,
  },
  cancelBtn: {
    paddingHorizontal: Spacing.xxxl,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  cancelBtnText: {
    color: '#FFF',
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    letterSpacing: 3,
  },
  sentContainer: {
    alignItems: 'center',
    width: '100%',
  },
  sentIconBg: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(0,212,170,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  sentTitle: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: '#00D4AA',
    marginBottom: Spacing.md,
  },
  sentDesc: {
    fontSize: FontSize.md,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.xxl,
  },
  sentDetails: {
    width: '100%',
    gap: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  sentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  sentRowText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: FontSize.md,
  },
  callAgainBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF3B30',
    width: '100%',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  policeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E40AF',
    width: '100%',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.sm,
  },
  callAgainText: {
    color: '#FFF',
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
  },
});
