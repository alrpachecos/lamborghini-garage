import React from 'react';
import { Image, View } from 'react-native';
import { styles } from './styles';
import imgLogo from '../../../assets/logo.png';

const Logo = () => {
  return (
    <View style={styles.logoContainer}>
      <Image
        style={styles.imageLogo}
        source={imgLogo}
        alt="Logo Lamborghini"
      />
    </View>
  );
};

export default Logo;
