import { useState, useRef, useEffect } from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  Modal, 
  TextInput, 
  Pressable,
  Alert
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import {
  Send,
  MapPin,
  History,
  Star,
  Package,
  LogOut,
  ChevronRight,
  Clock,
  Camera,
  User,
  HelpCircle,
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Edit3,
  Mail,
  Phone,
  Info,
  AlertTriangle,
  Sparkles,
  Bell,
  Truck,
  AlertCircle,
  Gift,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Mock Assets
const logoImg = require("../../../../assets/icon.png"); 
const sendParcelIcon = "https://i.imgur.com/a6gHhtu.png";
const trackPackageIcon = "https://i.imgur.com/HHNarFY.png";
const historyIcon = "https://i.imgur.com/4Xgmx8D.png";
const rateReviewIcon = "https://i.imgur.com/pvzfoIz.png";
const sadMascotImg = "https://i.imgur.com/6bx4yV2.png";
const mascotWavingImg = "https://i.imgur.com/G4RbCRo.png";

export default function CustomerHomeScreen() {
  const navigation = useNavigation<any>();
  const [userName, setUserName] = useState("Guest User");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const notifications = [
    {
      id: "1",
      type: "delivery",
      title: "Package In Transit",
      message: "Your parcel PKS-2024-001 is on its way to Makati City.",
      time: "2 mins ago",
    },
    {
      id: "2",
      type: "promo",
      title: "Weekend Flash Sale!",
      message: "Get 20% off on all inter-city deliveries this Saturday.",
      time: "1 hour ago",
    }
  ];

  const handleLogout = () => {
    setShowLogoutModal(false);
    navigation.navigate("RoleSelection");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F0F9F8]">
      {/* Header */}
      <View className="h-16 flex-row items-center justify-between px-4 bg-white border-b border-[#39B5A8]/10">
        <Image source={logoImg} className="h-8 w-32" resizeMode="contain" />
        <View className="flex-row items-center gap-2">
          <TouchableOpacity 
            onPress={() => setShowNotifications(true)}
            className="p-2 border border-[#39B5A8]/20 rounded-xl"
          >
            <Bell size={20} className="text-[#39B5A8]" />
            <View className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
          </TouchableOpacity>
          
          <TouchableOpacity className="w-9 h-9 rounded-full border-2 border-[#39B5A8]/20 overflow-hidden bg-[#E6F4F2] items-center justify-center">
            <User size={18} className="text-[#39B5A8]" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setShowLogoutModal(true)} className="p-2">
            <LogOut size={20} className="text-red-500" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-4 pt-4">
        {/* Welcome Section */}
        <View className="mb-6">
          <Text className="text-2xl font-black text-[#041614]">Hello, {userName}!</Text>
          <Text className="text-sm font-bold text-[#39B5A8] uppercase tracking-widest mt-1">Verified Customer</Text>
        </View>

        {/* Action Grid */}
        <View className="flex-row flex-wrap gap-4 mb-8">
           <ActionCard 
             title="Send Parcel" 
             desc="Book delivery" 
             icon={sendParcelIcon} 
             bgColor="bg-orange-50" 
             onPress={() => {}} 
           />
           <ActionCard 
             title="Track Package" 
             desc="Live tracking" 
             icon={trackPackageIcon} 
             bgColor="bg-blue-50" 
             onPress={() => {}} 
           />
           <ActionCard 
             title="History" 
             desc="Past orders" 
             icon={historyIcon} 
             bgColor="bg-teal-50" 
             onPress={() => {}} 
           />
           <ActionCard 
             title="Reviews" 
             desc="Rate service" 
             icon={rateReviewIcon} 
             bgColor="bg-purple-50" 
             onPress={() => {}} 
           />
        </View>

        {/* Active Deliveries */}
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-xl font-black text-[#041614]">Active Deliveries</Text>
          <TouchableOpacity><Text className="text-[#39B5A8] font-bold text-xs">View All</Text></TouchableOpacity>
        </View>

        <View className="space-y-4">
          <DeliveryItem 
            id="PKS-2024-001" 
            dest="Makati City" 
            status="In Transit" 
            time="15 mins away" 
            color="text-blue-500" 
            bg="bg-blue-50" 
          />
          <DeliveryItem 
            id="PKS-2024-002" 
            dest="Quezon City" 
            status="Out for Delivery" 
            time="30 mins away" 
            color="text-orange-500" 
            bg="bg-orange-50" 
          />
        </View>

        <View className="h-20" />
      </ScrollView>

      {/* Notifications Modal */}
      <Modal visible={showNotifications} transparent animationType="fade">
        <Pressable className="flex-1 bg-black/40" onPress={() => setShowNotifications(false)}>
          <View className="absolute top-20 right-4 w-64 bg-white rounded-3xl p-4 shadow-2xl">
            <Text className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Notifications</Text>
            {notifications.map(n => (
              <View key={n.id} className="mb-4 border-b border-gray-50 pb-2">
                <Text className="font-black text-[#041614] text-xs">{n.title}</Text>
                <Text className="text-[10px] text-gray-500 mt-0.5">{n.message}</Text>
                <Text className="text-[8px] text-[#39B5A8] font-bold mt-1 uppercase">{n.time}</Text>
              </View>
            ))}
          </View>
        </Pressable>
      </Modal>

      {/* Logout Modal */}
      <Modal visible={showLogoutModal} transparent animationType="fade">
        <View className="flex-1 bg-black/60 items-center justify-center p-6">
          <View className="bg-white rounded-[40px] w-full max-w-sm p-8 pt-16 items-center">
            <View className="w-32 h-32 bg-gray-100 rounded-full items-center justify-center mb-6 absolute -top-16">
               <Image source={{ uri: sadMascotImg }} className="w-24 h-24" />
            </View>
            <Text className="text-2xl font-black text-center text-[#041614] mb-2 leading-tight">Your parcels will miss you!</Text>
            <Text className="text-gray-400 text-xs text-center mb-8 px-4 font-medium">Logging out means your active deliveries won't be tracked here. Sure?</Text>
            <View className="w-full gap-3">
              <TouchableOpacity onPress={handleLogout} className="w-full py-4 bg-red-500 rounded-2xl items-center">
                <Text className="text-white font-black text-sm uppercase">Sign Me Out</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowLogoutModal(false)} className="w-full py-4 items-center">
                <Text className="text-[#39B5A8] font-black text-sm uppercase">Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function ActionCard({ title, desc, icon, bgColor, onPress }: any) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className={`w-[47%] h-32 rounded-[32px] p-5 justify-end relative shadow-sm border border-[#39B5A8]/05 bg-white overflow-hidden`}
    >
      <View className={`absolute top-0 right-0 w-20 h-20 rounded-full -mr-8 -mt-8 ${bgColor} opacity-40`} />
      <Image source={{ uri: icon }} className="w-24 h-24 absolute -top-4 -right-4 opacity-80" resizeMode="contain" />
      <View>
        <Text className="text-base font-black text-[#041614] leading-tight">{title}</Text>
        <Text className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-0.5">{desc}</Text>
      </View>
    </TouchableOpacity>
  );
}

function DeliveryItem({ id, dest, status, time, color, bg }: any) {
  return (
    <View className="bg-white border border-[#39B5A8]/10 rounded-3xl p-4 flex-row items-center gap-4 shadow-sm">
      <View className="w-12 h-12 bg-[#F0F9F8] rounded-2xl items-center justify-center">
        <Package size={24} className="text-[#39B5A8]" />
      </View>
      <View className="flex-1">
        <View className="flex-row items-center gap-2">
          <Text className="font-black text-[#1A5D56] text-sm">{id}</Text>
          <View className={`px-2 py-0.5 rounded-full ${bg}`}>
            <Text className={`text-[8px] font-black uppercase ${color}`}>{status}</Text>
          </View>
        </View>
        <Text className="text-xs text-gray-500 font-medium">{dest}</Text>
        <View className="flex-row items-center gap-1 mt-1">
          <Clock size={10} className="text-[#39B5A8]" />
          <Text className="text-[9px] text-[#39B5A8] font-bold">{time}</Text>
        </View>
      </View>
      <TouchableOpacity className="bg-[#39B5A8] w-8 h-8 rounded-full items-center justify-center">
        <ArrowRight size={16} className="text-white" />
      </TouchableOpacity>
    </View>
  );
}
