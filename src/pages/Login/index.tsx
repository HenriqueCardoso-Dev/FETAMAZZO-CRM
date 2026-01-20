import FetamazzoLogo from '@/assets/fetamazzo_logo.png';
import './style.css';
import { LoginForm } from '@/components/LoginForm';


function Login() {
  return(
    <div className='container'>
      <aside>
        <img src={FetamazzoLogo} alt="" />
      </aside>

      <LoginForm/>

    </div>
  )
}

export default Login
