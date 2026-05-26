import { StyleSheet } from 'react-native';
import COLORS from '../../constants/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  input: {
    width: 64,
    height: 64,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '700',
    backgroundColor: COLORS.white,
  },
});

export default styles;
