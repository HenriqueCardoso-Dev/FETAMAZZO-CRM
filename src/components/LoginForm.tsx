import { Button } from "./ui/button";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
})

type loginSchema = z.infer<typeof loginSchema>;

export function LoginForm() {

  const { register, handleSubmit } = useForm<loginSchema>({
    resolver: zodResolver(loginSchema),
  });

  async function handleLogin(data: loginSchema) {
    const url = import.meta.env.VITE_BACKEND_BASE_URL+'/login';
    const response = await axios.post(url, data);

    console.log(response);
  }

  return (
    <div className='login'>
      <form onSubmit={handleSubmit(handleLogin)}>
        <Card className="w-[500px] shadow-2xl">
          <CardContent>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    type="email"
                    placeholder="email@example.com"
                    required
                    {...register("email")}
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    <a
                      href="#"
                      className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <Input type="password" required {...register("password")} />
                </div>
              </div>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full cursor-pointer">
              Login
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  )
}

function csrfToken(): import("axios").AxiosHeaderValue | undefined {
  throw new Error("Function not implemented.");
}
