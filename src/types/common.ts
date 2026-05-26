export interface ButtonProps {
  title: string
  onPress: () => void
  disabled?: boolean
  loading?: boolean
}

export interface OTPInputProps {
  length?: number
  onChangeOTP: (otp: string) => void
}
