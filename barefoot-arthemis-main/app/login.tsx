import { loginUser } from '@/services/authService';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '@/constants/designSystem';
import { Link, router } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Toast from 'react-native-toast-message';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Toast.show({
        type: 'error',
        text1: 'Missing Information',
        text2: 'Please enter both email and password',
        position: 'top',
      });
      return;
    }

    setLoading(true);
    const result = await loginUser(email, password);
    setLoading(false);

    if (result.success) {
      Toast.show({
        type: 'success',
        text1: 'Welcome Back! 🐾',
        text2: 'Login successful',
        position: 'top',
        visibilityTime: 2000,
      });
      router.replace('/(tabs)');
    } else {
      Toast.show({
        type: 'error',
        text1: 'Login Failed',
        text2: result.error,
        position: 'top',
      });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <View style={styles.content}>
        {/* Decorative pink blob */}
        <View style={styles.pinkBlob} />

        {/* Login Title */}
        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Enter your email and Password</Text>

        {/* Pet Icons */}
        <View style={styles.petIconsContainer}>
          <Text style={styles.petIcon}>🦜</Text>
          <Text style={styles.petIcon}>🐶</Text>
          <Text style={styles.petIcon}>🐱</Text>
          <Text style={styles.petIcon}>🐯</Text>
        </View>

        {/* Username Input */}
        <View style={styles.inputContainer}>
          <View style={styles.iconCircle}>
            <Text style={styles.inputIcon}>👤</Text>
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="yourmail@example.com"
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <View style={styles.iconCircle}>
            <Text style={styles.inputIcon}>🔒</Text>
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.inputLabel}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••••••"
                placeholderTextColor="#999"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}>
                <Text style={styles.eyeIconText}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Remember Me Toggle */}
        <View style={styles.rememberContainer}>
          <TouchableOpacity
            style={styles.toggleContainer}
            onPress={() => setRememberMe(!rememberMe)}>
            <View style={[styles.toggle, rememberMe && styles.toggleActive]}>
              <View style={[styles.toggleCircle, rememberMe && styles.toggleCircleActive]} />
            </View>
            <Text style={styles.rememberText}>Remember</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginButtonText}>Login</Text>
          )}
        </TouchableOpacity>

        {/* Register Link */}
        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>Don't have an account? </Text>
          <Link href="/register" asChild>
            <TouchableOpacity>
              <Text style={styles.registerLink}>Register Now!</Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Admin Login Button - Hidden (tap bottom corner) */}
        <TouchableOpacity
          style={styles.adminButton}
          onPress={() => router.push('/admin-login')}
          activeOpacity={1}>
          <Text style={styles.adminButtonText}>  </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing['4xl'],
    backgroundColor: Colors.surface,
    margin: Spacing.lg,
    marginTop: Spacing['3xl'],
    borderRadius: BorderRadius.xl,
    position: 'relative',
    overflow: 'hidden',
    ...Shadows.lg,
  },
  pinkBlob: {
    position: 'absolute',
    top: -50,
    left: -30,
    width: 200,
    height: 200,
    backgroundColor: Colors.primaryLight,
    borderRadius: 100,
    opacity: 0.2,
  },
  title: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
    textAlign: 'center',
    marginTop: Spacing['3xl'],
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  petIconsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 40,
  },
  petIcon: {
    fontSize: 50,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.base,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconCircle: {
    width: 45,
    height: 45,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.base,
    ...Shadows.sm,
  },
  inputIcon: {
    fontSize: 20,
  },
  inputWrapper: {
    flex: 1,
  },
  inputLabel: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    marginBottom: 2,
    fontWeight: Typography.fontWeight.medium,
  },
  input: {
    fontSize: Typography.fontSize.base,
    color: Colors.text,
    padding: 0,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eyeIcon: {
    padding: 5,
  },
  eyeIconText: {
    fontSize: 18,
    opacity: 0.5,
  },
  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.lg,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.border,
    padding: 2,
    justifyContent: 'center',
  },
  toggleActive: {
    backgroundColor: Colors.primary,
  },
  toggleCircle: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    ...Shadows.sm,
  },
  toggleCircleActive: {
    alignSelf: 'flex-end',
  },
  rememberText: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
  },
  loginButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.lg,
    alignItems: 'center',
    marginTop: Spacing.sm,
    ...Shadows.md,
  },
  loginButtonText: {
    color: Colors.textInverse,
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Spacing.lg,
  },
  registerText: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
  },
  registerLink: {
    fontSize: Typography.fontSize.base,
    color: Colors.primary,
    fontWeight: Typography.fontWeight.bold,
  },
  adminButton: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    width: 40,
    height: 40,
    opacity: 0.05,
  },
  adminButtonText: {
    fontSize: 1,
    color: 'transparent',
  },
});
