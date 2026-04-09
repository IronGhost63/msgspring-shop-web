import { cookies } from 'next/headers';
import { CreateProductDto } from "./dto/createProduct.dto";
import { CreateUserDto } from "./dto/createUser.dto";
import { UpdateUserDto } from "./dto/updateUser.dto";
import { CreateOrderDto } from "./dto/createOrder.dto";
import { FindProductDto } from "./dto/findProduct.dto";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const API = async (path: string, options: any = {}) => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken');

    const headers = new Headers(options.headers ?? {});

    if ( accessToken ) {
      headers.append('Authorization', `Bearer ${accessToken}`);
    }

    const requestOption = {
      ...options,
      headers,
      credentials: 'include',
    }

    const response = await fetch(`${API_URL}${path}`, requestOption);

    const payload = await response.json();

    if (!response.ok) {
      throw new Error('API Error', {
        cause: {
          status: response.status,
          message: response.statusText,
          payload: payload,
        }
      });
    }

    return payload;
  } catch ( error: unknown ) {
    // console.log(error.cause)

    return error.cause.payload;
  }
}

export default {
  // Login
  login: async (email: string, password: string) => {
    try {
      const data = await API('/auth/login', {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        })
      });

      return data;
    } catch( error: unknown ) {
      throw error;
    }
  },

  // User
  getUsers: async () => {
    try {
      const data = await API('/users');

      return data;
    } catch( error: unknown ) {
      throw error;
    }
  },

  getUser: async (userId: string) => {
    try {
      const data = await API(`/users/${userId}`);

      return data;
    } catch( error: unknown ) {
      throw error;
    }
  },

  createUser: async (userDetail: CreateUserDto) => {
    try {
      const data = await API('/users', {
        method: 'POST',
        body: JSON.stringify(userDetail),
      });

      return data;
    } catch( error: unknown ) {
      throw error;
    }
  },

  updateUser: async (userId: string, userDetail: UpdateUserDto) => {
    try {
      const data = await API(`/users/${userId}`, {
        method: 'PATCH',
        body: JSON.stringify(userDetail),
      });

      return data;
    } catch( error: unknown ) {
      throw error;
    }
  },

  // Products
  getProducts: async (query: FindProductDto) => {
    try {
      const params = new URLSearchParams(query);
      const data = await API(`/products?${params.toString()}`);

      return data;
    } catch( error: unknown ) {
      throw error;
    }
  },

  getProduct: async (productId: string) => {
    try {
      const data = await API(`/products/${productId}`);

      return data;
    } catch( error: unknown ) {
      throw error;
    }
  },

  createProduct: async (productDetail: CreateProductDto) => {
    try {
      const data = await API('/products', {
        method: 'POST',
        body: JSON.stringify(productDetail)
      });

      return data;
    } catch( error: unknown ) {
      throw error;
    }
  },

  // Orders
  getOrders: async () => {
    try {
      const data = await API('/orders');

      return data;
    } catch( error: unknown ) {
      throw error;
    }
  },

  getOrder: async (orderId: string) => {
    try {
      const data = await API(`/orders/${orderId}`);

      return data;
    } catch( error: unknown ) {
      throw error;
    }
  },

  createOrder: async (orderDetail: CreateOrderDto) => {
    try {
      const data = await API('/orders', {
        method: 'POST',
        body: JSON.stringify(orderDetail)
      });

      return data;
    } catch( error: unknown ) {
      throw error;
    }
  },
}
