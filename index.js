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
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&appid=${OPENWEATHER_APPID}&units=metric&lang=pt_BR`
  return axios.get(url)
}

function obterNoticias() {
  const url = `https://newsapi.org/v2/everything?q=${Q}&language=pt&sortBy=popularity&apiKey=${NEWS_APPID}`
  return axios.get(url)
}


console.log(`\nIniciando consultas para a cidade ${Q}...\n\n`)

obterCoords()
  .then(resposta => {
    const coords = resposta.data[0]
    console.log(`-> Coordenadas\nLatitude=${coords.lat}\nLongitude=${coords.lon}\n\n`)
  })
  .catch(erro => {
    console.log(`Não foi possível obter as coordenadas: ${erro}\n`)
  })

; (async () => {
  try {
    const resposta = await obterPrevisao()
    console.log(`-> Previsão do Tempo\nSensação Térmica=${resposta.data.main.feels_like}°C\nDescrição=${resposta.data.weather[0].description}\n\n`)
  } catch (erro) {
    console.log(`Não foi possível obter a previsão: ${erro}\n`)
  }
})()

obterNoticias()
  .then(resposta => {
    const noticias = resposta.data.articles
    const corpo = noticias.slice(0, 3).map(noticia => `Título=${noticia.title}\nDescrição=${noticia.description}\n\n`).reduce((ac, v) => ac + v)
    console.log(`-> Notícias\n${corpo}`)
  })
  .catch(erro => {
    console.log(`Não foi possível obter as notícias: ${erro}`)
  })
