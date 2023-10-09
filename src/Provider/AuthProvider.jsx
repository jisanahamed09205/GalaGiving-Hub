import { createContext, useEffect, useState } from "react";
import app from "../Firebase/firebase.config";
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";


export const AuthContext = createContext(null)

const auth = getAuth(app);

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null)

    const createUser = (email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password);
    }

    const signIn = (email,password) =>{
        signInWithEmailAndPassword(auth,email,password)
    }

    const LogOut = () => {
        return signOut(auth)
        // .then()
        // .catch(error=>{
        //     console.error(error);
        // })
    }

    useEffect(()=>{
        const unSubscribe = onAuthStateChanged(auth,currentUser=>{
            console.log('user is now auth state ', currentUser);
            setUser(currentUser);
        });
        return () =>{
            unSubscribe();
        }
    },[])

    const authInfo = {
        user,
        createUser,
        LogOut,
        signIn,
    }

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;