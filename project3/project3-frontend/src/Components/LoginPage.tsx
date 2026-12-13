import AuthFormComponent from "./AuthFormComponent";
import useAuthform from "../hooks/useAuthForm";

export default function LoginPage() {
    const auth = useAuthform("login")
    return <div>
        <AuthFormComponent {...auth}  currentPage="login" nextPage="register"/>
    </div>
}