import axios from 'axios';
import { CAR_API_BASE_URL } from '../constants/car';
import { ICar } from '../components/CardView/types';

interface IApiResponse {
  cars: ICar[];
}

export const fetchGetCarData = async (id: number) => {
  try {
    const response = await axios.get<IApiResponse>(CAR_API_BASE_URL);
    const carData =
      response.data.cars.find((car) => car.id === id) || null;

    return carData;
  } catch (error) {
    console.log('Erro ao buscas dados da api: ', error);
  }
};
