require('dotenv').config()
const axios = require('axios')

const OPENWEATHER_APPID = process.env.OPENWEATHER_APPID
const NEWS_APPID = process.env.NEWS_APPID
const Q = process.env.Q


function obterCoords() {
  const url = `http://api.openweathermap.org/geo/1.0/direct?q=${Q},,BR&limit=1&appid=${OPENWEATHER_APPID}`
  return axios.get(url)
}


console.log(`Iniciando consultas para a cidade ${Q}`)
console.log("-> Obtendo coordenadas...")

obterCoords()
  .then((resposta) => {
    console.log(`Latitude=${resposta.data[0].lat}, Longitude=${resposta.data[0].lon}`)
  })
  .catch((erro) => {
    console.log(`Não foi possível obter as coordenadas: ${erro}`)
  })
