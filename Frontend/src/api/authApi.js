import axios from "axios";

const API_URL = import.meta.env.API_URL  || 'https://movie-database-5dt9.onrender.com'

export async function loginUser(userData) {
  const response = await axios.post(
    `${API_URL}/auth/login`,
    userData,
    {
      withCredentials: true,
    }
  );

  return response.data;
}

export async function registerUser(userData) {
  const response = await axios.post(
    `${API_URL}/auth/register`,
    userData,
    {
      withCredentials: true,
    }
  );

  return response.data;
}