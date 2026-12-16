import { demoMode } from "../api/demoAdapter";
import { Controller, useForm, type FieldErrors } from "react-hook-form";
import toast from "react-hot-toast";
import Input from "../components/UI/Input";
import Button from "../components/UI/Button";
import api from "../api/axios";
import { setAuthSession } from "../context/authSession";
import { useNavigate } from "react-router-dom";
interface LoginFormData {
  email: string;
  password: string;
}

const Login = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const Navigate = useNavigate();
  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await api.post("users/auth", {
        email: data.email,
        password: data.password,
      });
      if (response.status === 200 && typeof response.data._id === "string" && response.data._id) {
        setAuthSession(response.data._id, response.data.isAdmin === true || response.data.isAdmin === "true");
        toast.success(`خوش آمدید ${response.data.username} 🙂`);
        Navigate("/home");
      } else {
        toast.error("پاسخ ورود نامعتبر است");
      }
    } catch {
      toast.error("خطا در ورود :( لطفاً مجدداً تلاش کنید");
    }
  };

  const onInvalid = (formErrors: FieldErrors<LoginFormData>) => {
    Object.entries(formErrors).forEach(([, err]) => {
      const msg = err?.message ?? "فیلد نامعتبر";
      toast.error(msg);
    });
  };

  return (
    <div className="flex min-h-screen items-start justify-center pr-10 gap-48 bg-[var(--color-gray-lite)] dark:bg-[var(--color-bg-dark)] p-4 overflow-hidden">
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="flex w-full max-w-[541px] flex-col justify-start mr-20 p-6 md:p-8"
        dir="rtl"
      >
        <h2 className="mb-10 text-3xl font-bold text-gray-800 dark:text-white">
          ورود
        </h2>

        {demoMode && <div className="mb-5 rounded-lg border p-3" dir="ltr"><p className="text-sm">Demo accounts (password: demo123)</p><p className="text-sm">customer@example.test</p><p className="text-sm">admin@example.test</p></div>}
        <div className="mb-5">
          <Controller
            name="email"
            control={control}
            rules={{
              required: "ایمیل خود را وارد کنید",
              minLength: {
                value: 3,
                message: "ایمیل  باید حداقل 3 کاراکتر باشد",
              },
            }}
            render={({ field }) => (
              <Input
                {...field}
                type="email"
                label="ایمیل"
                placeholder="ایمیل خود را وارد نمایید"
                className="w-full"
              />
            )}
          />
        </div>

        <div className="mb-4">
          <Controller
            name="password"
            control={control}
            rules={{
              required: "رمز عبور الزامی است",
              minLength: {
                value: 6,
                message: "رمز عبور باید حداقل 6 کاراکتر باشد",
              },
            }}
            render={({ field }) => (
              <Input
                {...field}
                type="password"
                label="رمز عبور"
                placeholder="رمزعبور خود را وارد نمایید"
                className="w-full"
              />
            )}
          />
        </div>

        <Button
          className="w-full rounded-lg bg-gradient-to-r bg-[var(--color-pink-secondry)] dark:bg-[#DB2777] py-3 text-white transition-all hover:from-pink-600 hover:to-pink-700"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "در حال ارسال..." : "ورود"}
        </Button>

        <p className="mt-6 text-sm text-gray-600">
          عضو یستید؟{" "}
          <Button
            to="/register"
            className="font-medium text-pink-500 hover:text-pink-600"
          >
            ثبت نام
          </Button>
        </p>
      </form>

      <img
        src="LoginPic-light.png"
        alt="login background"
        className="hidden md:block max-h-[873px] h-full max-w-[1117px] w-full  object-contain ml-6"
      />
    </div>
  );
};

export default Login;
