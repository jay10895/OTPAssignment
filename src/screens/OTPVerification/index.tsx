import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Text,
  View,
  Alert,
} from 'react-native';

import OTPInput from '../../components/OTPInput';
import AppButton from '../../components/AppButton';
import Timer from '../../components/Timer';

import useCountdown from '../../hooks/useCountdown';
import { verifyOTPService } from '../../services/authService';
import { isOTPComplete } from '../../utils/helpers';
import styles from './styles';

const OTPVerification = () => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const {
    seconds,
    resetTimer,
    isRunning,
  } = useCountdown(60);

  const handleVerify = async () => {
    try {
      setLoading(true);

      await verifyOTPService(otp);

      Alert.alert('Success', 'OTP Verified Successfully');
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    setOtp('');
    resetTimer();

    console.log('OTP Resent');
  };
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Text style={styles.title}>
          OTP Verification
        </Text>

        <Text style={styles.subTitle}>
          Enter the 4 digit verification code sent to your mobile number.
        </Text>

        <View style={styles.otpWrapper}>
          <OTPInput onChangeOTP={setOtp} />
        </View>

        <View style={styles.timerWrapper}>
          <Timer
            seconds={seconds}
            disabled={isRunning}
            onResend={handleResend}
          />
        </View>
        <View style={styles.buttonWrapper}>
          <AppButton
            title="Verify"
            loading={loading}
            disabled={!isOTPComplete(otp)}
            onPress={handleVerify}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default OTPVerification;
