import * as React from "react";
import {
  NavigationContainer
} from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from "@react-navigation/drawer";
import { useTheme } from "../context/ThemeContext";
import HomeScreen from "../screens/HomeScreen";
import NewsDetail from "../screens/NewsDetail";
import LoginScreen from "../screens/LoginScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { Article } from "../api/newsApi";
import { Ionicons } from "@expo/vector-icons";
import { Animated } from "react-native";

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  HomeDrawer: { category?: string };
  NewsDetail: { article: Article };
  Profile: { role?: string };
};

const Stack = createStackNavigator<RootStackParamList>();
const Drawer = createDrawerNavigator();

const categoriesMap = {
  general: "General",
  technology: "Tecnología",
  sports: "Deportes",
  health: "Salud",
  business: "Negocios",
  science: "Ciencia",
  entertainment: "Entretenimiento",
};

// Drawer personalizado con sombreado y animación en categoría activa
function CustomDrawerContent(props: any) {
  const { colors, toggleTheme, increaseFont, decreaseFont, theme, fontSize } =
    useTheme();
  const categories = Object.keys(
    categoriesMap
  ) as Array<keyof typeof categoriesMap>;

  const currentCategory =
    props.state?.routes?.[0]?.params?.category || "general";

  return (
    <DrawerContentScrollView
      {...props}
      style={{ backgroundColor: colors.background }}
    >
      <DrawerItem
        label="Mi Perfil"
        icon={({ color, size }) => (
          <Ionicons
            name="person-circle-outline"
            size={size}
            color={color}
          />
        )}
        labelStyle={{ color: colors.text, fontSize, fontWeight: "bold" }}
        onPress={() => props.navigation.navigate("Profile")}
      />

      <DrawerItem
        label="CATEGORÍAS"
        labelStyle={{
          color: colors.primary,
          fontSize: fontSize - 2,
          fontWeight: "bold",
          marginTop: 20,
        }}
        onPress={() => {}}
      />

      {categories.map((cat) => {
        const isActive = currentCategory === cat;

        return (
          <Animated.View
            key={cat}
            style={{
              backgroundColor: isActive ? colors.accent + "22" : "transparent",
              borderRadius: 8,
              marginHorizontal: 10,
              transform: [
                {
                  scale: isActive ? 1.05 : 1,
                },
              ],
            }}
          >
            <DrawerItem
              label={categoriesMap[cat]}
              labelStyle={{
                color: colors.text,
                fontSize: fontSize - 1,
                marginLeft: 5,
              }}
              onPress={() =>
                props.navigation.navigate("Home", {
                  screen: "HomeDrawer",
                  params: { category: cat },
                })
              }
            />
          </Animated.View>
        );
      })}

      <DrawerItem
        label="CONFIGURACIONES"
        labelStyle={{
          color: colors.primary,
          fontSize: fontSize - 2,
          fontWeight: "bold",
          marginTop: 20,
        }}
        onPress={() => {}}
      />
      <DrawerItem
        label={theme === "light" ? " Modo Oscuro" : " Modo Claro"}
        labelStyle={{
          color: colors.text,
          fontSize: fontSize - 1,
          marginLeft: 10,
        }}
        onPress={toggleTheme}
      />
      <DrawerItem
        label="Aumentar tamaño de letra"
        labelStyle={{
          color: colors.text,
          fontSize: fontSize - 1,
          marginLeft: 10,
        }}
        onPress={increaseFont}
      />
      <DrawerItem
        label="Disminuir tamaño de letra"
        labelStyle={{
          color: colors.text,
          fontSize: fontSize - 1,
          marginLeft: 10,
        }}
        onPress={decreaseFont}
      />
    </DrawerContentScrollView>
  );
}

function DrawerNavigator({ route }: any) {
  const { colors } = useTheme();
  const initialCategory = route?.params?.category || "general"; // abrir "general" al iniciar sesión

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: colors.accent },
        headerTintColor: "#fff",
      }}
      initialParams={{ category: initialCategory }}
    >
      <Drawer.Screen
        name="HomeDrawer"
        component={HomeScreen}
        initialParams={{ category: initialCategory }}
        options={{
          title: "Noticias",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="newspaper-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

function Navigator() {
  const { colors } = useTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.accent },
        headerTintColor: "#fff",
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Home"
        component={DrawerNavigator}
        options={{ headerShown: false }}
        initialParams={{ category: "general" }} // enviar general al iniciar sesión
      />
      <Stack.Screen
        name="NewsDetail"
        component={NewsDetail}
        options={{ title: "Detalles" }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "Mi Perfil" }}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Navigator />
    </NavigationContainer>
  );
}
