let currentLight = "Green";
let waitTame;

function changeTrafficLight(){
    if(currentLight == "Green"){
        console.log("Now it is Green light..")
        currentLight = "Yellow";
        waitTame = 2000;

    }else if(currentLight == "Yellow"){
        currentLight = "Red";
        waitTame = 10000;

    }else{
        currentLight = "Green";
        waitTame = 10000;

    }

    console.log(`The light is now changed to ${currentLight}`);

    setTimeout(changeTrafficLight, waitTame);

}


changeTrafficLight();