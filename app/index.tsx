import "@/global.css";
import { SafeAreaView } from "react-native-safe-area-context";
import LogInScreen from "@/app/vista/LogIn";

export default function Index() {
  return (
    <SafeAreaView className='flex-1'>
      <LogInScreen></LogInScreen>
    </SafeAreaView>
  );
}