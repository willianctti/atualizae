/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "agenciadenoticias.ibge.gov.br",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
