module.exports = {
  reactStrictMode: true,
  images: {
    domains: ['your-image-domain.com'], // Replace with your image domain if needed
  },
  env: {
    BUSINESS_PHONE: process.env.BUSINESS_PHONE,
    BUSINESS_EMAIL: process.env.BUSINESS_EMAIL,
    BUSINESS_ADDRESS: process.env.BUSINESS_ADDRESS,
  },
};