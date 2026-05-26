import { StyleSheet } from 'react-native';
import COLORS from '../../constants/color';
import SPACING from '../../constants/spacing';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.black,
  },
  subTitle: {
    fontSize: 15,
    color: COLORS.textLight,
    marginTop: SPACING.sm,
    lineHeight: 22,
  },
  otpWrapper: {
    marginTop: SPACING.xl,
  },
  timerWrapper: {
    marginTop: SPACING.lg,
    alignItems: 'center',
  },
  buttonWrapper: {
    marginTop: SPACING.xl,
  },
});

export default styles;
