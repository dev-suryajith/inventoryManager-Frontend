import commonAPI from "./commonAPI"
import serverURL from "./serverURL"


export const registerUserAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/registerUser`, reqBody)
}
export const loginUserAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/login`, reqBody)
}



export const addCustomerAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/addCustomer`, reqBody)
}
export const getAllCustomersAPI = async () => {
    return await commonAPI("GET", `${serverURL}/getAllCustomers`, )
}




export const addProductAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/addProduct`, reqBody)
}
export const getAllProductsAPI = async () => {
    return await commonAPI("GET", `${serverURL}/getAllProducts`, )
}
export const updateProductAPI = async (reqBody) => {
    return await commonAPI("PUT", `${serverURL}/updateProduct`, reqBody)
}
export const deleteProductAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/deleteProduct`, reqBody)
}

