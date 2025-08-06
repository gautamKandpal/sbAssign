
require('dotenv').config()
const axios = require("axios")
const OKTA_DOMAIN = process.env.OKTA_DOMAIN
const OKTA_API_TOKEN = process.env.OKTA_API_TOKEN

async function getUsers(req, res) {
    try {
        const response = await axios.get(`${OKTA_DOMAIN}/api/v1/users`, {
            headers: {
                Authorization: `SSWS ${OKTA_API_TOKEN}`,
                Accept: 'application/json'
            }
        })
        const users = response.data
        return res.status(200).json(users)
    } catch (err) {
        console.log(err)
        return res.json({
            status: 500,
            message: "Error Fetching users"
        })
    }
}

async function getDevices(req, res) {
    try {
        const response = await axios.get(`https://${OKTA_DOMAIN}/api/v1/devices`, {
            headers: {
                Authorization: `SSWS ${OKTA_API_TOKEN}`,
                Accept: 'application/json'
            }
        });
        const devices = response.data
        return res.status(200).json(devices)
    } catch (err) {
        console.log(err)
        return res.json({
            status: 500,
            message: "Error fetching devices "
        })
    }
}

async function getDeviceById(req, res) {
    try {
        const deviceId = req.params.id
        const response = await axios.get(`https://${OKTA_DOMAIN}/api/v1/devices/${deviceId}`, {
            headers: {
                Authorization: `SSWS ${OKTA_API_TOKEN}`,
                Accept: 'application/json'
            }
        });
        const device = response.data
        return res.status(200).json(device)
    } catch (err) {
        console.log(err)
        return res.json({
            status: 500,
            message: "Error fetching devices "
        })
    }
}

module.exports = {
    getUsers,
    getDevices,
    getDeviceById
}