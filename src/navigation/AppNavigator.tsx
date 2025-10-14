
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import all the screens
import AddNewCardScreen from '../screens/Payments/AddNewCardScreen';
import CancelOrderScreen from '../screens/Orders/CancelOrderScreen';
import IntroduceStep1Screen from '../screens/Onboarding/IntroduceStep1Screen';
import IntroduceStep2Screen from '../screens/Onboarding/IntroduceStep2Screen';
import IntroduceStep3Screen from '../screens/Onboarding/IntroduceStep3Screen';
import IntroduceStep4Screen from '../screens/Onboarding/IntroduceStep4Screen';
import OtpVerificationScreen from '../screens/Auth/OtpVerificationScreen';
import PaymentMethodsScreen from '../screens/Payments/PaymentMethodsScreen';
import PromotionDetailScreen from '../screens/Promotions/PromotionDetailScreen';
import PromotionsScreen from '../screens/Promotions/PromotionsScreen';
import RatingAndReviewScreen from '../screens/Feedback/RatingAndReviewScreen';
import SetPinSecurityScreen from '../screens/Security/SetPinSecurityScreen';
import SetProfileScreen from '../screens/Onboarding/SetProfileScreen';
import SetTouchIdScreen from '../screens/Security/SetTouchIdScreen';
import SpecialOffersScreen from '../screens/SpecialOffersScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="AddNewCard" component={AddNewCardScreen} />
        <Stack.Screen name="CancelOrder" component={CancelOrderScreen} />
        <Stack.Screen name="IntroduceStep1" component={IntroduceStep1Screen} />
        <Stack.Screen name="IntroduceStep2" component={IntroduceStep2Screen} />
        <Stack.Screen name="IntroduceStep3" component={IntroduceStep3Screen} />
        <Stack.Screen name="IntroduceStep4" component={IntroduceStep4Screen} />
        <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
        <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
        <Stack.Screen name="PromotionDetail" component={PromotionDetailScreen} />
        <Stack.Screen name="Promotions" component={PromotionsScreen} />
        <Stack.Screen name="RatingAndReview" component={RatingAndReviewScreen} />
        <Stack.Screen name="SetPinSecurity" component={SetPinSecurityScreen} />
        <Stack.Screen name="SetProfile" component={SetProfileScreen} />
        <Stack.Screen name="SetTouchId" component={SetTouchIdScreen} />
        <Stack.Screen name="SpecialOffers" component={SpecialOffersScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
