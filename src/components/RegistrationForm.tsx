

import axios from "axios";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { Notify } from "notiflix";

interface FormData {
  fullnames: string;
  email: string;
  password: string;
}

const RegistarationForm = () => {
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onRegister = async (data: FormData) => {
    try {
      const {fullnames,email, password } = data;
      const formData = new FormData();
      formData.append("fullnames",fullnames);
      formData.append("email", email);
      formData.append("password", password);

      const res = await axios.post(`http://localhost:5000/api_v1/user/userRegistration`, formData,
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );
      console.log("===================", res.data);


      Notify.success("Registration Successful");
      reset();
    }



    catch (error) {
      console.log(error);

    }

  }





  return (
    < div className="flex flex-col items-center" >
      <form className="flex flex-col gap-3 mt-20 w-[20rem] h-[15rem] pl-20 "
        onSubmit={handleSubmit(onRegister)}

      >

        <input type="text" placeholder="username" className="w-[15rem] p-1 border border-stone-500 rounded-sm"
          {...register("fullnames", { required: true })}

        />

        <input type="email" placeholder="email" className="w-[15rem] p-1 border border-stone-500 rounded-sm"
          {...register("email", { required: true })}

        />
        <input type="password" placeholder="password" className="w-[15rem] p-1 border border-stone-500 rounded-sm"
          {...register("password", { required: true, minLength: 3 })}

        />
        <button type="submit" className="p-1 w-16 bg-blue-500 rounded-sm text-white">Register</button>
        <span>If you have an Account  <span><Link to="/login">Login</Link></span> </span>
      </form>

    </div>
  )
}

export default RegistarationForm;