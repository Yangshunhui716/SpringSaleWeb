import axios from "axios"

export const endpoints = {
    'categories':'/categories',
    'products':'/products'
}

export default axios.create({
    baseURL: "http://localhost:8000/SpringSaleAppV1/api"
})