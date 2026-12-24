const fs = require('node:fs');
const list = fs.readFileSync("All-Timezones.txt", "utf8").split("\n");
for (let i = 0; i < list.length; i++) {
    list[i] = "<option value=\"" + list[i] + "\">" + TZtoCity(list[i]) + "</option>";
    console.log(list[i]);
}

function TZtoCity(TZName) {
    let TZNameArray = TZName.split("/");
    return TZNameArray[TZNameArray.length - 1].replaceAll("_", " ");
}