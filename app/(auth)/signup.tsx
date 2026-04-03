import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '../../lib/utils';
import { useAuthStore } from '../../stores/auth-store';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { FontSize, FontWeight, Spacing, BorderRadius } from '../../constants/theme';

export default function SignupScreen() {
  const router = useRouter();
  const colors = useColors();
  const { signup, isLoading } = useAuthStore();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const e: { [key: string]: string } = {};
    if (!fullName.trim()) e.fullName = 'Full name is required';
    if (!email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email';
    if (!phone) e.phone = 'Phone number is required';
    else if (phone.length < 10) e.phone = 'Enter a valid phone number';
    if (!password) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'Minimum 6 characters';
    if (password !== confirmPassword) e.confirmPassword = 'Passwords do not match';
    if (!agreed) e.agreed = 'You must accept the terms';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSignup = async () => {
    if (!validate()) return;
    try {
      await signup({ fullName, email, phone, password });
      router.replace('/(onboarding)/vehicle-setup');
    } catch (err) {
      Alert.alert('Signup Failed', 'Something went wrong. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtn}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Create Account</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Join TOW IT for instant roadside help
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Input
            label="Full Name"
            placeholder="Ahmed Khan"
            value={fullName}
            onChangeText={setFullName}
            error={errors.fullName}
            icon="account-outline"
            autoCapitalize="words"
          />
          <Input
            label="Email"
            placeholder="ahmed@example.com"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            keyboardType="email-address"
            icon="email-outline"
          />
          <Input
            label="Phone Number"
            placeholder="+92 300 1234567"
            value={phone}
            onChangeText={setPhone}
            error={errors.phone}
            keyboardType="phone-pad"
            icon="phone-outline"
          />
          <Input
            label="Password"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            error={errors.password}
            secureTextEntry
            icon="lock-outline"
          />
          <Input
            label="Confirm Password"
            placeholder="••••••••"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            error={errors.confirmPassword}
            secureTextEntry
            icon="lock-check-outline"
          />

          {/* Terms */}
          <TouchableOpacity
            style={styles.termsRow}
            onPress={() => setAgreed(!agreed)}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name={agreed ? 'checkbox-marked' : 'checkbox-blank-outline'}
              size={22}
              color={agreed ? colors.primary : colors.textTertiary}
            />
            <Text style={[styles.termsText, { color: colors.textSecondary }]}>
              I agree to the{' '}
              <Text style={{ color: colors.primary }}>Terms & Conditions</Text>
            </Text>
          </TouchableOpacity>
          {errors.agreed && (
            <Text style={[styles.errorText, { color: colors.danger }]}>
              {errors.agreed}
            </Text>
          )}

          <Button
            title="Create Account"
            onPress={handleSignup}
            loading={isLoading}
            fullWidth
            size="lg"
            style={{ marginTop: Spacing.lg }}
          />
        </View>

        {/* Google */}
        <TouchableOpacity
          style={[styles.googleBtn, { borderColor: colors.border, backgroundColor: colors.surface }]}
          onPress={() =>
            Alert.alert('Google Signup', 'Google authentication coming soon.')
          }
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="google" size={22} color="#DB4437" />
          <Text style={[styles.googleText, { color: colors.text }]}>
            Sign up with Google
          </Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Already have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={[styles.footerLink, { color: colors.primary }]}>
              Sign In
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: 60,
    paddingBottom: Spacing.huge,
  },
  backBtn: {
    marginBottom: Spacing.lg,
    width: 40,
  },
  header: {
    marginBottom: Spacing.xxl,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.extrabold,
  },
  subtitle: {
    fontSize: FontSize.md,
    marginTop: Spacing.sm,
  },
  form: {
    marginBottom: Spacing.xl,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  termsText: {
    marginLeft: Spacing.sm,
    fontSize: FontSize.sm,
    flex: 1,
  },
  errorText: {
    fontSize: FontSize.xs,
    marginTop: Spacing.xs,
    marginLeft: Spacing.xxl,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    marginBottom: Spacing.xxxl,
  },
  googleText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    marginLeft: Spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: { fontSize: FontSize.md },
  footerLink: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
  },
});
