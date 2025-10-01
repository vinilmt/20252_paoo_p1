require('dotenv').config()
const axios = require('axios')

const OPENWEATHER_APPID = process.env.OPENWEATHER_APPID
const NEWS_APPID = process.env.NEWS_APPID
const Q = process.env.Q


function obterCoords() {
  const url = `http://api.openweathermap.org/geo/1.0/direct?q=${Q},,BR&limit=1&appid=${OPENWEATHER_APPID}`
  return axios.get(url)
}

async function obterPrevisao() {
  const coords = (await obterCoords()).data[0]
  const url =  `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&appid=${OPENWEATHER_APPID}&units=metric&lang=pt_BR`
  return axios.get(url)
}


console.log(`Iniciando consultas para a cidade ${Q}`)

obterCoords()
  .then((resposta) => {
    const coords = resposta.data[0]
    console.log(`-> Coordenadas:\nLatitude=${coords.lat}, Longitude=${coords.lon}`)
  })
  .catch((erro) => {
    console.log(`Não foi possível obter as coordenadas: ${erro}`)
  })

;(async () => {
  try {
    const resposta = await obterPrevisao()  
    console.log(`-> Previsão do Tempo:\nSensação Térmica=${resposta.data.main.feels_like}°C, Descrição=${resposta.data.weather[0].description}`)
  } catch (erro) {
    console.log(`Não foi possível obter a previsão: ${erro}`)
  }
})()
