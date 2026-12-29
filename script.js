function toggleMode() {
    const html = document.documentElement
    
    html.classList.toggle('light')

    const img = document.querySelector("#avatar1 img")

    if(html.classList.contains('light')){
    img.setAttribute('src','assets/assets/avatar-light.jpg')        
    } else 
    img.setAttribute('src','assets/assets/avatar.jpg')         

}