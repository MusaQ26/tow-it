import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors, getInitials } from '../../lib/utils';
import { useAuthStore } from '../../stores/auth-store';
import { useVehicleStore } from '../../stores/vehicle-store';
import { useThemeStore } from '../../stores/theme-store';
import VehicleCard from '../../components/VehicleCard';
import { FontSize, FontWeight, Spacing, BorderRadius } from '../../constants/theme';

export default function ProfileScreen() {
  const router = useRouter();
  const colors = useColors();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const { vehicles, removeVehicle } = useVehicleStore();
  const { mode, toggleTheme } = useThemeStore();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  const MenuItem = ({
    icon,
    title,
    subtitle,
    onPress,
    color = colors.text,
    rightElement,
  }: {
    icon: string;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    color?: string;
    rightElement?: React.ReactNode;
  }) => (
    <TouchableOpacity
      style={[styles.menuItem, { borderBottomColor: colors.border }]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={[styles.menuIcon, { backgroundColor: color + '15' }]}>
        <MaterialCommunityIcons name={icon as any} size={22} color={color} />
      </View>
      <View style={styles.menuText}>
        <Text style={[styles.menuTitle, { color }]}>{title}</Text>
        {subtitle && (
          <Text style={[styles.menuSubtitle, { color: colors.textTertiary }]}>
            {subtitle}
          </Text>
        )}
      </View>
      {rightElement || (
        <MaterialCommunityIcons name="chevron-right" size={22} color={colors.textTertiary} />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>
              {getInitials(user?.fullName || 'GU')}
            </Text>
          </View>
          <Text style={[styles.userName, { color: colors.text }]}>
            {user?.fullName || 'Guest User'}
          </Text>
          <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
            {user?.email || 'guest@towit.com'}
          </Text>
          <Text style={[styles.userPhone, { color: colors.textTertiary }]}>
            {user?.phone || '+92 300 0000000'}
          </Text>
        </View>

        {/* My Vehicles */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>My Vehicles</Text>
            <TouchableOpacity onPress={() => router.push('/(onboarding)/vehicle-setup')}>
              <MaterialCommunityIcons name="plus-circle" size={24} color={colors.primary} />
            </TouchableOpacity>
          </View>
          {vehicles.length > 0 ? (
            vehicles.map((v) => (
              <VehicleCard
                key={v.id}
                vehicle={v}
                onDelete={() =>
                  Alert.alert('Remove Vehicle', `Remove ${v.model}?`, [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Remove', style: 'destructive', onPress: () => removeVehicle(v.id) },
                  ])
                }
              />
            ))
          ) : (
            <TouchableOpacity
              style={[styles.addCard, { borderColor: colors.border }]}
              onPress={() => router.push('/(onboarding)/vehicle-setup')}
            >
              <MaterialCommunityIcons name="plus" size={24} color={colors.primary} />
              <Text style={[styles.addText, { color: colors.primary }]}>
                Add your first vehicle
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Settings Menu */}
        <View style={[styles.menuSection, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <MenuItem
            icon="weather-night"
            title="Dark Mode"
            subtitle={mode === 'dark' ? 'On' : 'Off'}
            rightElement={
              <Switch
                value={mode === 'dark'}
                onValueChange={toggleTheme}
                trackColor={{ false: colors.border, true: colors.primary + '60' }}
                thumbColor={mode === 'dark' ? colors.primary : '#FFF'}
              />
            }
          />
          <MenuItem
            icon="phone-in-talk"
            title="Emergency Contacts"
            subtitle="Manage your contacts"
            onPress={() => Alert.alert('Emergency Contacts', 'Manage your emergency contacts here.\n\nDefault: Rescue 1122')}
          />
          <MenuItem
            icon="credit-card-outline"
            title="Payment Methods"
            subtitle="Cash, Card, Wallet"
            onPress={() => Alert.alert('Payment', 'Payment methods:\n• Cash\n• Debit/Credit Card\n• JazzCash\n• EasyPaisa')}
          />
          <MenuItem
            icon="bell-outline"
            title="Notifications"
            subtitle="Push notification settings"
            onPress={() => Alert.alert('Notifications', 'Notification preferences will be available soon.')}
          />
          <MenuItem
            icon="help-circle-outline"
            title="Help & Support"
            subtitle="FAQs and contact support"
            onPress={() => Alert.alert('Support', 'Email: support@towit.pk\nPhone: 0800-TOW-IT')}
          />
          <MenuItem
            icon="shield-check-outline"
            title="Privacy & Security"
            onPress={() => Alert.alert('Privacy', 'Your data is encrypted and secure.')}
          />
          <MenuItem
            icon="information-outline"
            title="About TOW IT"
            subtitle="Version 1.0.0"
            onPress={() => Alert.alert('About', 'TOW IT v1.0.0\n\nRoadside Rescue, Anytime.\n\nMade in Pakistan 🇵🇰')}
          />
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={[styles.logoutBtn, { backgroundColor: colors.dangerLight }]}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="logout" size={22} color={colors.danger} />
          <Text style={[styles.logoutText, { color: colors.danger }]}>Logout</Text>
        </TouchableOpacity>

        <Text style={[styles.footer, { color: colors.textTertiary }]}>
          TOW IT v1.0.0 • Made with ❤️ in Pakistan
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.huge,
    paddingTop: Spacing.sm,
  },
  profileCard: {
    alignItems: 'center',
    padding: Spacing.xxl,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.xl,
    borderWidth: 1,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    color: '#FFF',
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
  },
  userName: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
  },
  userEmail: {
    fontSize: FontSize.md,
    marginTop: 2,
  },
  userPhone: {
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
  },
  addCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    gap: Spacing.sm,
  },
  addText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
  },
  menuSection: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginBottom: Spacing.xl,
    borderWidth: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 0.5,
  },
  menuIcon: {
    width: 38,
    height: 38,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
  },
  menuSubtitle: {
    fontSize: FontSize.xs,
    marginTop: 1,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  logoutText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
  },
  footer: {
    textAlign: 'center',
    fontSize: FontSize.xs,
    marginBottom: Spacing.xl,
  },
});
