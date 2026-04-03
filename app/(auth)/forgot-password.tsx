import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '../../lib/utils';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { FontSize, FontWeight, Spacing, BorderRadius } from '../../constants/theme';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const colors = useColors();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError('Enter a valid email address');
      return;
    }
    setError('');
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSent(true);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.content}>
        {/* Back */}
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>

        {sent ? (
          <View style={styles.successContainer}>
            <View style={[styles.successIcon, { backgroundColor: colors.successLight }]}>
              <MaterialCommunityIcons name="check-circle" size={64} color={colors.success} />
            </View>
            <Text style={[styles.title, { color: colors.text }]}>Check Your Email</Text>
            <Text style={[styles.desc, { color: colors.textSecondary }]}>
              We've sent a password reset link to{'\n'}
              <Text style={{ color: colors.primary, fontWeight: FontWeight.semibold }}>
                {email}
              </Text>
            </Text>
            <Button
              title="Back to Login"
              onPress={() => router.replace('/(auth)/login')}
              fullWidth
              size="lg"
              style={{ marginTop: Spacing.xxxl }}
            />
          </View>
        ) : (
          <>
            <View style={styles.header}>
              <View style={[styles.iconBox, { backgroundColor: colors.primary + '18' }]}>
                <MaterialCommunityIcons name="lock-reset" size={40} color={colors.primary} />
              </View>
              <Text style={[styles.title, { color: colors.text }]}>Forgot Password?</Text>
              <Text style={[styles.desc, { color: colors.textSecondary }]}>
                Enter the email linked to your account and we'll send a reset link.
              </Text>
            </View>

            <Input
              label="Email Address"
              placeholder="ahmed@example.com"
              value={email}
              onChangeText={setEmail}
              error={error}
              keyboardType="email-address"
              icon="email-outline"
            />

            <Button
              title="Send Reset Link"
              onPress={handleSend}
              loading={loading}
              fullWidth
              size="lg"
              style={{ marginTop: Spacing.lg }}
            />
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xxl,
    paddingTop: 60,
  },
  backBtn: {
    marginBottom: Spacing.xxl,
    width: 40,
  },
  header: {
    marginBottom: Spacing.xxxl,
  },
  iconBox: {
    width: 72,
    height: 72,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.extrabold,
    marginBottom: Spacing.sm,
  },
  desc: {
    fontSize: FontSize.md,
    lineHeight: 22,
  },
  successContainer: {
    alignItems: 'center',
    paddingTop: 60,
  },
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xxl,
  },
});
