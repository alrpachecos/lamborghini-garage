import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';

const Separator = () => {
  return (
    <View style={styles.separatorContainer}>
      <View style={styles.separator}></View>
    </View>
  );
};

export default Separator;
