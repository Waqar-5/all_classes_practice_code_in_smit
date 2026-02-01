var fullUrl = document.getElementById("url")
var domainName = document.getElementById("domain")
var pathName = document.getElementById("pathName")
var hashName = document.getElementById("hash")
var assignName = document.getElementById("assignValue")
var replaceName = document.getElementById("replaceValue")


fullUrl.addEventListener("click", function() {
    console.log(window.location.href)
})


domainName.addEventListener("click", function() {
    console.log(window.location.hostname)
})

pathName.addEventListener("click", function() {
    console.log(window.location.pathname)
})

pathName.addEventListener("click", function() {
    console.log(window.location.hash)
})

assignName.addEventListener("click", function() {
    console.log(window.location.assign("https://www.netacad.com/"))
    // window.open(assignName)
})


replaceName.addEventListener("click", function() {
    console.log(window.location.replace("https://www.youtube.com/"))
})

