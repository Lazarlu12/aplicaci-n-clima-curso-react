const diffKelvin = 273.15;

export const formattedTemp = (temp) => {
  return parseInt(temp - diffKelvin);
};
