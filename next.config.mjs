/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Le tableau de bord ne peut pas être affiché dans le cadre d'un autre site.
  async headers() {
    return [{ source: "/admin/:path*", headers: [{ key: "X-Frame-Options", value: "DENY" }, { key: "Referrer-Policy", value: "no-referrer" }] }];
  },
};
export default nextConfig;
