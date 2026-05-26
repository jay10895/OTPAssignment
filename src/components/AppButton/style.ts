import { StyleSheet } from 'react-native';
import COLORS from '../../constants/color';

const styles = StyleSheet.create({
  container: {
    height: 54,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
  },
  disabledContainer: {
    backgroundColor: COLORS.disabled,
  },
  title: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default styles;
