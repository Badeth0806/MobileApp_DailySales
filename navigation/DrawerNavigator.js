import { createDrawerNavigator } from '@react-navigation/drawer';
import DashboardScreen from '../screens/DashboardScreen';
import DailySalesScreen from '../screens/DailySalesScreen';
import AboutScreen from '../screens/AboutScreen';
import CustomDrawer from './CustomDrawer';


const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator drawerContent={(props) => <CustomDrawer {...props} />}>
      <Drawer.Screen name="Home" component={DashboardScreen} />
      <Drawer.Screen name="Daily Sales" component={DailySalesScreen} />
      <Drawer.Screen name="About" component={AboutScreen} />
    </Drawer.Navigator>
  );
}
