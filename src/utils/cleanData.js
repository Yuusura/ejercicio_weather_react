export function cleanData(arrayList) {

    const today = formatDate(new Date)

    //filtramos por las tempetaruas que son unicamente del dia actual
    return arrayList.filter(item => item.dt_txt.split(" ")[0] === today)
}

//Damos formato a la fecha del dia actual en formato ano-mes-dia
function formatDate(date) {
    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()
    return `${year}-${month}-${day}`
}