import { httpClient } from "../apis";

export const signIn = ({ email, password, bulCase }) => {
  return httpClient.post("/public/login", {
    email,
    password,
    bulCase
  });
};

export const check = ({ email, code, }) => {
  return httpClient.post("/public/checksessionn", {
    email,
    code,
  });
};

export const signUp = ({firstName,lastName,email,password,password2,recaptcha,location,recentJobLevel,recentWorkArea,sizeOfOrganization,titleProfessions,company,languages,city,bulCase}) => {
  return httpClient.post("/public/register", {firstName,lastName,email,password,password2,recaptcha,location,recentJobLevel,recentWorkArea,sizeOfOrganization,titleProfessions,company,languages: [languages],city,bulCase});
};

// export const passwordRecovery = (email: string) => {
//   return httpClient.post("/public/auth/password-recovery", {
//     email,
//   });
// };

// export const verifyToken = (token:string) => {
//   return httpClient.post("/public/auth/verify-token", {
//     token,
//   });
// };

// export const resetPassword = (token:string, password:string) => {
//   return httpClient.patch("/public/auth/reset-password", {
//     token,
//     password,
//   });
// };
