import "@/global.css";
import RootLayoutContent from "@/src/components/RootLayoutContent";
import { AuthProvider } from "@/src/context/AuthContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutContent />
    </AuthProvider>
  );
}
