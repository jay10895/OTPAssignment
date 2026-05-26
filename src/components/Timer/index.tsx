import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface Props {
  seconds: number
  onResend: () => void
  disabled: boolean
}

const Timer = ({
  seconds,
  onResend,
  disabled,
}: Props) => {
  return (
    <View>
      {disabled ? (
        <Text>
          Resend OTP in {seconds}s
        </Text>
      ) : (
        <TouchableOpacity onPress={onResend}>
          <Text>Resend OTP</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Timer;
