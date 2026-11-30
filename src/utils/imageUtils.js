import luna from "../assets/luna.png";
import sol from "../assets/sol.png";
import lluvia from "../assets/lluvia.png";
import nieve from "../assets/nieve.png";
import nubes from "../assets/nubes.png";

export function showImage(weather, time) {
    let img = ""
    if (weather === "Clear" && (time === "21:00:00" || time === "00:00:00" || time === "03:00:00")) {
        img = luna
    } else if (weather === "Clear") {
        img = sol
    } else if (weather === "Clouds") {
        img = nubes
    } else if (weather === "Rain") {
        img = lluvia
    } else if (weather === "Snow") {
        img = nieve
    }
    return img
}