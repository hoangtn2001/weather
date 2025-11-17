let search = document.querySelector('.search')
let city = document.querySelector('.city')
let country = document.querySelector('.country')
let shortDesc = document.querySelector('.short-desc')
let value = document.querySelector('.value')
let visibility = document.querySelector('.visibility span')
let wind = document.querySelector('.wind span')
let sun = document.querySelector('.sun span')
let time  = document.querySelector('.time')
let content  = document.querySelector('.content')
let body  = document.querySelector('body')

async function FchangeWeatherUi(){
    let url = `https://api.openweathermap.org/data/2.5/find?q=hanoi&appid=cb8d857e9528680474d1a7a90b239fba`
    let data = await fetch(url).then(res=>res.json())
        data = data.list[1];
        city.innerText = data.name
        country.innerText = data.sys.country;
        visibility.innerText = data.main.temp+ 'm'
        wind.innerText = data.wind.speed + '%'
        sun.innerText = data.main.humidity + '%'
        let temp = Math.round((data.main.temp-273.15))
        value.innerText=temp;         shortDesc.innerText = data.weather[0] ? data.weather[0].main : '';
        time.innerText = new Date().toLocaleString('vi')
        if(temp < 15){
            body.setAttribute("class","cold")
        }
        if(temp < 25 && temp>15){
            body.setAttribute("class","cool")
        }
        if(temp>25 && temp < 35){
            body.setAttribute("class","warm")
        }
        if(temp > 35){
            body.setAttribute("class","hot")
        }
}

async function changeWeatherUi(){
    let capvalue = search.value.trim()
    let url = `https://api.openweathermap.org/data/2.5/find?q=${capvalue}&appid=cb8d857e9528680474d1a7a90b239fba`
    let data = await fetch(url).then(res=>res.json())
    console.log(data);
    if(data.cod != 200||data.list.length==0){
        content.classList.add('hide');
    }else{
        content.classList.remove('hide')
        console.log(data.list);
        data = data.list[1]? data.list[1]:data.list[0];
        console.log(data);
        city.innerText = data.name
        country.innerText = data.sys.country;
        visibility.innerText = data.main.temp+ 'm'
        wind.innerText = data.wind.speed + '%'
        sun.innerText = data.main.humidity + '%'
        let temp = Math.round((data.main.temp-273.15))
        value.innerText=temp; 
        shortDesc.innerText = data.weather[0] ? data.weather[0].main : '';
        time.innerText = new Date().toLocaleString('vi');
        if(temp < 15){
            body.setAttribute("class","cold")
        }
        if(temp < 25 && temp>15){
            body.setAttribute("class","cool")
        }
        if(temp>25 && temp < 35){
            body.setAttribute("class","warm")
        }
        if(temp > 35){
            body.setAttribute("class","hot")
        }
    }
}
FchangeWeatherUi()
search.addEventListener('keypress', function(e){
    if(e.code === "Enter"){
    changeWeatherUi()
    }
})

