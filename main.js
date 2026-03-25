const form = document.querySelector('form')
const h1 = document.querySelector('h1')
const h2 = document.querySelector('h2')
const input = document.querySelector('input')
const img = document.querySelector('img')
const p = document.querySelector('p')
const h3 = document.querySelector('h3')




const fetchWeather = async (e) =>{
     
    e.preventDefault()

    try {
    
        
        const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=b65b652093594f59bcd91352262103&q=${input.value}&days=5&aqi=yes`)
    const data = await response.json()

    h1.innerText = data.current.temp_c + "°C"
    h2.innerText = data.location.name
    img.setAttribute("src", data.current.condition.icon)
    p.innerText = data.current.condition.text


    const cards = document.querySelectorAll(".card")

data.forecast.forecastday.forEach((day, index) => {

    const card = cards[index]

    const date = card.querySelector(".date")
    const icon = card.querySelector(".icon")
    const temp = card.querySelector(".temp")
    const condition = card.querySelector(".condition")

    date.innerText = day.date
    icon.src = "https:" + day.day.condition.icon
    temp.innerText = day.day.avgtemp_c + "°C"
    condition.innerText = day.day.condition.text
})

    console.log(data)

    } catch (error){
        window.alert("Please Enter Valid City Name")
    }
    
    
    
    form.reset()
}    

form.addEventListener("submit" ,fetchWeather )