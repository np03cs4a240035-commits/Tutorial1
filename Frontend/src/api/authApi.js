import axios from "axios";

const APIURL =
  import.meta.env.VITE_APIURL ||
  "https://movie-database-5dt9.onrender.com";

export async function loginUser(userData) {
  const response = await axios.post(
    `${APIURL}/auth/login`,
    userData,
    {
      withCredentials: true,
    }
  );

  return response.data;
}

export async function registerUser(userData) {
  const response = await axios.post(
    `${APIURL}/auth/register`,
    userData,
    {
      withCredentials: true,
    }
  );

  return response.data;
}

export async function logoutUser() {
  const response = await axios.post(
    `${APIURL}/auth/logout`,
    {},
    {
      withCredentials: true,
    }
  );

  return response.data;
}