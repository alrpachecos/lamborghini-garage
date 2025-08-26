import { fetchGetCarData } from '../../api/getCars';
import { ICar } from './types';

export const loadCarData = async (
  id: number,
  setCarData: React.Dispatch<React.SetStateAction<ICar | null>>
) => {
  try {
    const response = await fetchGetCarData(id);
    if (response) {
      setCarData(response);
    }
  } catch (error) {
    console.log('Erro ao buscar dados da api: ', error);
    setCarData(null);
  }
};

export const handlePreviousItem = async (
  carData: ICar | null,
  setCarData: React.Dispatch<React.SetStateAction<ICar | null>>
) => {
  try {
    if(carData && carData?.id > 1) {
      const response = await fetchGetCarData(carData.id - 1);
      if(response) {
        setCarData(response);
      }
    }
  } catch (error) {
    console.log("Erro ao buscar dados da api: ", error)
    setCarData(null);
  }
};

export const hanldeNextItem = async (
  carData: ICar | null,
  setCarData: React.Dispatch<React.SetStateAction<ICar | null>>
) => {
  try {
    if(carData && carData?.id < 10) {
      const response = await fetchGetCarData(carData.id + 1);
      if(response) {
        setCarData(response);
      }
    }
  } catch (error) {
    console.log("Erro ao buscar dados da api: ", error)
    setCarData(null);
  }
};
