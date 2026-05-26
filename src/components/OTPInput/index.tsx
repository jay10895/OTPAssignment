import React, { useRef, useState } from 'react';
import {
  View,
  TextInput,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';

import { OTPInputProps } from '../../types/common';
import styles from './style';

const OTPInput = ({
  length = 4,
  onChangeOTP,
}: OTPInputProps) => {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(''));

  const inputRefs = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    if (text.length > 1) {
      const pastedOTP = text.slice(0, length).split('');
      const updatedOTP = [...otp];

      pastedOTP.forEach((digit, idx) => {
        updatedOTP[idx] = digit;
      });

      setOtp(updatedOTP);
      onChangeOTP(updatedOTP.join(''));
      return;
    }

    const updatedOTP = [...otp];
    updatedOTP[index] = text;

    setOtp(updatedOTP);
    onChangeOTP(updatedOTP.join(''));

    if (text && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (
    event: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number,
  ) => {
    if (
      event.nativeEvent.key === 'Backspace' &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      {otp.map((digit, index) => {
        return (
          <TextInput
            key={index}
            ref={ref => (inputRefs.current[index] = ref)}
            value={digit}
            style={styles.input}
            autoFocus
            keyboardType="number-pad"
            maxLength={length}
            onChangeText={text => handleChange(text, index)}
            onKeyPress={event => handleBackspace(event, index)}
          />
        );
      })}
    </View>
  );
};
export default OTPInput;
