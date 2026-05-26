export const verifyOTPService = async (otp: string) => {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('OTP Verified:', otp);
      resolve(true);
    }, 2000);
  });
};
