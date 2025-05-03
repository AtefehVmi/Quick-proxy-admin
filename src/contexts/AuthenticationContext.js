// "use client"
// import React, { createContext, useEffect, useState, useContext } from "react";
// import axios from "axios";
// 
// import { useRouter } from "next/navigation";
// import Api from "@/services/Api";
// 
// const AuthContext = createContext();
// 
// export const AuthProvider = (props) => {
//   const router = useRouter();
//   const [loading, setLoading] = useState(true);
//   const [token, setToken] = useState(null);
//   const [profile, setProfile] = useState(null);
// 
//   async function updateProfile() {
//     setLoading(true);
//     Api.getProfile()
//       .then((res) => {
//         setProfile(res);
//         setLoading(false);
//       })
//       .catch((err) => {
//         if (err?.response?.data?.status_code === 403) {
//           router.push("/register");
//         } else if (err?.response?.data?.status_code === 401) {
//           router.push("/login");
//         }
//         setLoading(false);
//       });
//   }
// 
//   useEffect(() => {
//     setLoading(true);
//     async function loadFromCookies() {
//       const cookieToken = localStorage.getItem("token");
//       if (cookieToken) {
//         setToken(cookieToken);
//         await updateProfile();
//       } else {
//         setLoading(false);
//         setToken(null);
//       }
//     }
//     loadFromCookies();
//   }, []);
// 
//   const logout = () => {
//     localStorage.removeItem("token");
//     setToken(undefined);
//     setProfile(null);
//     router.push("/");
//   };
// 
//   return (
//     <AuthContext.Provider
//       value={{
//         isAuthenticated: !!profile,
//         profile,
//         setProfile,
//         logout,
//         loading,
//         setLoading,
//         token,
//         setToken,
//         updateProfile,
//       }}
//       {...props}
//     />
//   );
// };
// 
// export function useAuthContext() {
//   return useContext(AuthContext);
// }
