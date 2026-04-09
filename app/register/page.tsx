"use client"

import { useRouter } from 'next/navigation'
import { useForm, SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";
import Link from "next/link";

interface RegisterForm {
  email: string;
  name: string;
  password: string;
}

export default function Login() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterForm>({
    mode: 'onChange'
  });

  const onSubmit: SubmitHandler<RegisterForm> = async (data) => {
    try {
      const {email, name, password } = data;

      const apiResponse = await fetch('/api/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, name })
      });

      const json = await apiResponse.json();

      if ( Math.floor(json.statusCode/100) === 2 ) {
        toast('Account is created', {
          onClose: () => {
            router.push("/login");
          }
        });
      } else {
        toast.error(json.message);
      }
    } catch( error ) {
      toast.error(error.message);
    }
  };

  const inputNameOptions = {
    required: true,
  }

  const inputEmailOptions = {
    required: true,
    pattern: {
      value: /\S+@\S+\.\S+/,
      message: "Invalid email"
    }
  }

  const inputPasswordOptions = {
    required: true,
    minLength: {
      value: 6,
      message: "Password is too short"
    }
  }

  return (
    <div className="page-register flex justify-center items-center w-full h-screen">
      <div className="register-form border rounded-2xl p-6 mx-auto w-120 max-w-full">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h1 className="text-center text-2xl mb-10">Register</h1>
          <div className="input-row mb-4">
            <label htmlFor="register-email" className="block text-sm">Email</label>
            <input type="email" {...register('email', inputEmailOptions)} className="border p-2 w-full rounded" />
            {errors.email &&
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            }
          </div>
          <div className="input-row mb-4">
            <label htmlFor="register-name" className="block text-sm">Email</label>
            <input type="email" {...register('name', inputNameOptions)} className="border p-2 w-full rounded" />
            {errors.name &&
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            }
          </div>
          <div className="input-row mb-4">
            <label htmlFor="register-password" className="block text-sm">Password</label>
            <input type="password" {...register('password', inputPasswordOptions)} className="border p-2 w-full rounded" />
            {errors.password &&
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            }
          </div>
          <div className="input-row mb-4">
            <button type="submit" className="block text-center border w-full p-2 hover:bg-gray-300 cursor-pointer">Register</button>
          </div>
          <div className="input-row mb-4">
            <p className="text-center text-sm">Already have an account? <Link href="/login" className="hover:text-blue-800">Login</Link></p>
          </div>
        </form>
      </div>
    </div>
  );
}
