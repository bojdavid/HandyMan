export const login = async (data:any) =>{
    console.log("login - ", data)
}

export const signUp = async (data:any) =>{
    console.log("sign up - ", data)
}
export const verify_OTP_Email = async (data:any) =>{
     await new Promise(res => setTimeout(res, 1000)); // wait 300 ms
  return { status: true, message: "babssjdoabdiausdb", data };
}
