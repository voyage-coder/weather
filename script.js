
let btn = document.getElementById("search");
btn.addEventListener("click",async () => {
    let city = document.getElementById("place").value;
    let key = "b10f89a5dcf543bc964101456253105";
    let msg = document.getElementById("errMsg");
    if(city == ""){
        msg.style.display = "block";
    }else{
        msg.style.display = "none";
        let response = await fetch(`https://api.weatherapi.com/v1/current.json?q=${city}&key=${key}`);
        let data = await response.json();
        document.getElementById("cityName").innerText = `${data.location.name}`;
        document.getElementById("localTime").innerText = `Local Time : ${data.location.localtime}`;
        document.getElementById("temp").innerText = `Temperature in C: ${data.current.temp_c}`;
        document.getElementById("humidity").innerText = `Humidity : ${data.current.humidity}`;
        let w = document.getElementById("windVel").innerText = `Wind Velocity in kph : ${data.current.wind_kph}`;
        document.getElementById("condition").innerText = `Condition : ${data.current.condition.text}`;
        let cw = document.getElementById("change_w");
        let ct = document.getElementById("change_t");
        cw.style.display = "block";
        ct.style.display = "block";
        cw.addEventListener("click", () => {
            let w1 = document.getElementById("windVel");
            if (w1.innerText.includes("kph")) {
                w1.innerText = `Wind Velocity in mph: ${data.current.wind_mph}`;
            } else {
                w1.innerText = `Wind Velocity in kph: ${data.current.wind_kph}`;
            }
        });

        ct.addEventListener("click", () => {
            let t1 = document.getElementById("temp");
            if (t1.innerText.includes("C")) {
                t1.innerText = `Temperature in F: ${data.current.temp_f}`;
            } else {
                t1.innerText = `Temperature in C: ${data.current.temp_c}`;
            }
        });
        document.getElementById("wIcon").src = "https:" + data.current.condition.icon;
        const U_KEY = "_c6ER0okO3mf56Ni5-YmJZP1y5Sg4ybZ9KNk0DMRrVQ";
        let imgURL = `https://api.unsplash.com/photos/random?query=${city}+city&orientation=landscape&client_id=${U_KEY}`;
        let imgResponse = await fetch(imgURL);
        let imgData = await imgResponse.json();
        document.body.style.backgroundImage = `url(${imgData.urls.raw})`;
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
    }
});
