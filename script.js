let temperature = 25;
let lightStatus = false;
let motionDetected = false;
let humidity = 50;

function increaseTemp()
{
    temperature++;

    document.getElementById("temp").innerText =
    temperature;

    if(temperature > 30)
    {
        document.getElementById("fan").innerText = "ON";
        document.getElementById("fan").className = "on";
    }
    else
    {
        document.getElementById("fan").innerText = "OFF";
        document.getElementById("fan").className = "off";
    }
}

function toggleLight()
{
    lightStatus = !lightStatus;

    if(lightStatus)
    {
        document.getElementById("light").innerText = "ON";
        document.getElementById("light").className = "on";
    }
    else
    {
        document.getElementById("light").innerText = "OFF";
        document.getElementById("light").className = "off";
    }
}

function detectMotion()
{
    motionDetected = true;

    document.getElementById("motion")
    .innerText = "Detected";

    document.getElementById("motion")
    .className = "on";

    lightStatus = true;

    document.getElementById("light")
    .innerText = "ON";

    document.getElementById("light")
    .className = "on";

    setTimeout(function()
    {
        motionDetected = false;
        lightStatus = false;

        document.getElementById("motion")
        .innerText = "Not Detected";

        document.getElementById("motion")
        .className = "off";

        document.getElementById("light")
        .innerText = "OFF";

        document.getElementById("light")
        .className = "off";

    },5000);
}

setInterval(function()
{
    // Temperature
    temperature =
    Math.floor(Math.random() * 16) + 20;

    document.getElementById("temp")
    .innerText = temperature;

    // Humidity
    humidity =
    Math.floor(Math.random() * 41) + 40;

    document.getElementById("humidity")
    .innerText = humidity;

    // Fan Logic
    if(temperature > 30)
    {
        document.getElementById("fan")
        .innerText = "ON";

        document.getElementById("fan")
        .className = "on";
    }
    else
    {
        document.getElementById("fan")
        .innerText = "OFF";

        document.getElementById("fan")
        .className = "off";
    }

    // AC Logic
    if(temperature > 30 && humidity > 70)
    {
        document.getElementById("ac")
        .innerText = "ON";

        document.getElementById("ac")
        .className = "on";
    }
    else
    {
        document.getElementById("ac")
        .innerText = "OFF";

        document.getElementById("ac")
        .className = "off";
    }

},3000);