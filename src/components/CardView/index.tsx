import React, { useEffect, useState } from 'react';
import { Button, Image, Text, View } from 'react-native';
import { styles } from './styles';
import Logo from '../Logo';
import Separator from '../Separator';
import { CAR_ASSETS_BASE_URL } from '../../constants/car';
import BuyButton from '../BuyButton';
import { ICar } from './types';
import {
  handlePreviousItem,
  hanldeNextItem,
  loadCarData,
} from './actions';

const CardView = () => {
  const [carData, setCarData] = useState<ICar | null>(null);

  useEffect(() => {
    (async () => {
      await loadCarData(1, setCarData);
    })();
  }, []);

  const renderCarDetails = () => (
    <View style={{ alignItems: 'center' }}>
      <Text style={styles.carBrand}>Lamborghini</Text>
      <Text style={styles.carName}>{carData?.carName}</Text>
    </View>
  );

  const renderCarImage = () => (
    <Image
      style={styles.image}
      source={{
        uri: `${CAR_ASSETS_BASE_URL}/${carData?.id}.png`,
      }}
    />
  );

  const renderPriceControls = () => (
    <View style={styles.priceLabelContainer}>
      <Button
        title="<"
        color="#01a6b3"
        onPress={() => handlePreviousItem(carData, setCarData)}
      />
      <Text style={styles.priceLabel}>{carData?.price}</Text>
      <Button
        title=">"
        color="#01a6b3"
        onPress={() => hanldeNextItem(carData, setCarData)}
      />
    </View>
  );

  return (
    <View style={styles.cardContainer}>
      <Logo />
      <Separator />

      {renderCarDetails()}
      {renderCarImage()}

      <Separator />

      <BuyButton />

      {renderPriceControls()}
    </View>
  );
};

export default CardView;
