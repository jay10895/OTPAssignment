import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
} from 'react-native';

import { ButtonProps } from '../../types/common';
import COLORS from '../../constants/color';
import styles from './style';

const AppButton = ({
  title,
  onPress,
  disabled,
  loading,
}: ButtonProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[
        styles.container,
        disabled && styles.disabledContainer,
      ]}
      disabled={disabled || loading}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color={COLORS.white} />
      ) : (
        <Text style={styles.title}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default AppButton;
