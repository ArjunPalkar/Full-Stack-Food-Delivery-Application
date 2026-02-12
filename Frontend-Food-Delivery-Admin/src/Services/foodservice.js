import axios from 'axios';

const API_URL = 'http://localhost:8081/api/foods';

// ADD FOOD
export const addFood = async(foodData, image) => {
    const formData = new FormData();
    formData.append('food', JSON.stringify(foodData));
    formData.append('file', image);

    return axios.post(API_URL, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

// GET ALL FOODS
export const getAllFoods = async() => {
    return axios.get(API_URL);
};

// DELETE FOOD
export const deleteFood = async(id) => {
    return axios.delete(`${API_URL}/${id}`);
};