const apiKey = "AIzaSyA_9nLcz3xGa2CPFo0dzY0BOLcjvqEha9A";
const base = `https://www.googleapis.com/youtube/v3/search/?part=snippet`;

const output = document.querySelector(".output");
const searchBar = document.createElement("div");
output.append(searchBar);
searchBar.id="searchBar";

const span = document.createElement("span");
searchBar.append(span);
span.textContent = "Search YouTube:";

const searchField = document.createElement("input");
searchField.setAttribute("type", "text");
searchBar.append(searchField);

const btn = document.createElement("button");
btn.textContent = "Get Data";
searchBar.append(btn);

const myList = document.createElement("div");
output.append(myList);
myList.setAttribute("class", "list");

btn.addEventListener("click", getData);
searchField.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        getData();
        e.currentTarget.blur();
    }
});

function getData() {
    const url = `${base}&key=${apiKey}&type=video&q=${searchField.value}&maxResults=20`;
    fetch(url).then(rep=>rep.json()).
    then(data=>{
        addData(data.items);
    });
}

function addData(arr) {
    myList.innerHTML = "";
    const yt = "https://youtu.be/"
    arr.forEach((result) => {
        if (result.id.videoId) {
            const main = document.createElement("div");
            main.setAttribute("class", "box");
            myList.append(main);
            const myLink = document.createElement("a");
            myLink.textContent = result.id.videoId;
            myLink.setAttribute("href", yt+result.id.videoId);
            myLink.setAttribute("target", "_blank");
            console.log(result.snippet);

            const picture = document.createElement("img");
            const quality = result.snippet.thumbnails;
            const bestQuality = quality.maxres || quality.standard || quality.high || quality.medium || quality.default;
            picture.setAttribute("src", bestQuality.url);
            main.append(picture);

            const des = document.createElement("div");
            main.append(des);
            des.innerHTML = `<h3>${result.snippet.title}</h3><br><small>${result.snippet.description}</small>`;
            des.append(myLink);
        }
    });
}